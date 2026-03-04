import { Request, Response } from "express";
import { ResponseType } from "../../types/response.type"
import { ResponseStatus, HttpStatusCode, HeadersKeys, TransactionType, PaymentMethod, PaymentChannel, PaymentStatus, TransactionStatus } from "../../utils/enum.utils";
import { UserDb } from "../../db/mongo/user.mongo";
import { MethodResponseType } from "../../types/method-response.type";
import TransactionValidator from "../../validators/payment.validator";
import CommonUtils from "../../utils/common.utils";
import PaymentService from "../../service/payment.service";
import PaymentDb from "../../db/mongo/payment.mongo";
import { PaymentType } from "../../types/payment.type";
import CommonValidator from "../../validators/common.validator";
import { ITransaction } from '../../types/transaction.type';
import { TransactionModel } from '../../db/mongo/transaction.mongo';
import { PaymentInput } from '../../types/payment.input.type';

export default class WalletController {
    public static instance: WalletController = new WalletController();
    private constructor() {}

    public async getWallet(req: Request, res: Response): Promise<Response> {
        const userId = req.headers[HeadersKeys.xUserId] as string;
        const wallet = await UserDb.findOne({ _id: userId }, { walletBalance: 1 });
        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Wallet fetched successfully",
            data: wallet,
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async buyTokens(req: Request, res: Response): Promise<Response> {
        const { error } = TransactionValidator.instance.buyTokensSchema.validate(req.body);
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.details[0].message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        
        const { amount, paymentMethod, cardNumber, cardExpiryMonth, cardExpiryYear, cardCvv } = req.body;
        const userId = req.headers[HeadersKeys.xUserId] as string;
        const paymentData: PaymentInput = {
            amount: amount,
            currency: "INR",
            orderId: CommonUtils.instance.generateOrderId(userId),
            cardNumber,
            cardExpiryMonth,
            cardExpiryYear,
            cardCvv,
            customerDetails: {
                id: userId,
                name: "User",
                email: "user@example.com",
                phone: "9876543210",
            },
        };
        
        const paymentResponse = await PaymentService.instance.payment(paymentData, paymentMethod as PaymentMethod);
        if (!paymentResponse.status) {
            const newPayment = new PaymentDb({
                userId: userId,
                orderId: paymentData.orderId,
                channel: paymentResponse.data?.channel || PaymentChannel.CASHFREE,
                amountPaid: paymentData.amount,
                paymentStatus: PaymentStatus.FAILED,
                payloadData: {
                    orderId: paymentData.orderId,
                    amount: paymentData.amount,
                    reqData: paymentData,
                    resData: paymentResponse.data,
                },
            });
            await newPayment.save();
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: paymentResponse.message || "Payment failed",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
        
        const newPayment = new PaymentDb({
            userId: userId,
            orderId: paymentData.orderId,
            channel: paymentResponse.data?.channel || PaymentChannel.CASHFREE,
            amountPaid: paymentData.amount,
            paymentStatus: PaymentStatus.PROCESSING,
            payloadData: {
                orderId: paymentData.orderId,
                amount: paymentData.amount,
                reqData: paymentData,
                resData: paymentResponse.data,
            },
        });
        const paymentResp = await newPayment.save();
        const newTransaction: ITransaction = {
            userId,
            paymentId: paymentResp._id,
            type: TransactionType.CREDIT,
            status: TransactionStatus.PROCESSING,
            amount: paymentData.amount,
            description: "Buy Tokens",
        };
        await TransactionModel.create(newTransaction);
        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Payment processed successfully",
            data: paymentResponse.data?.paymentLink,
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async walletHistory(req: Request, res: Response): Promise<Response> {
        const { error } = CommonValidator.instance.paginationSchema.validate(req.query);
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const userId = req.headers[HeadersKeys.xUserId] as string;
        const { page, limit } = req.query;
        const skip = (Number(page) - 1) * Number(limit);
        const walletHistory = await TransactionModel.find({ userId: userId }).skip(skip).limit(Number(limit));
        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Success",
            data: walletHistory,
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async onStatusChange(paymentDetails: PaymentType): Promise<void> {
        if (paymentDetails.paymentStatus === PaymentStatus.COMPLETED) {
            await UserDb.findByIdAndUpdate(paymentDetails.userId,{isPaidUser: true});
            await TransactionModel.updateOne({ paymentId: paymentDetails._id }, { status: TransactionStatus.SUCCESS });
            await UserDb.updateOne({ _id: paymentDetails.userId }, { $inc: { walletBalance: paymentDetails.amountPaid } });
        } else if (paymentDetails.paymentStatus === PaymentStatus.FAILED || paymentDetails.paymentStatus === PaymentStatus.REFUNDED || paymentDetails.paymentStatus === PaymentStatus.CANCELLED) {
            await TransactionModel.updateOne({ paymentId: paymentDetails._id }, { status: TransactionStatus.FAILED });
        }
    }

    public async debitWallet(userId: string, amount: number, message: string): Promise<MethodResponseType<void>> {
        const resp = await UserDb.updateOne({ _id: userId, walletBalance: { $gte: amount } }, { $inc: { walletBalance: -amount } });
        if (resp.modifiedCount === 0) {
            return {
                status: false,
                message: "Insufficient balance",
            };
        }
        const newTransaction: ITransaction = {
            userId,
            type: TransactionType.DEBIT,
            status: TransactionStatus.SUCCESS,
            amount,
            description: message,
        };
        await TransactionModel.create(newTransaction);
        return {
            status: true,
            message: "Wallet debited successfully",
        };
    }

    public async creditWallet(userId: string, amount: number, message: string): Promise<MethodResponseType<void>> {
        const resp = await UserDb.updateOne({ _id: userId }, { $inc: { walletBalance: amount } });
        if (resp.modifiedCount === 0) {
            return {
                status: false,
                message: "Failed to credit wallet",
            };
        }
        const newTransaction: ITransaction = {
            userId,
            type: TransactionType.CREDIT,
            status: TransactionStatus.SUCCESS,
            amount,
            description: message,
        };
        await TransactionModel.create(newTransaction);
        return {
            status: true,
            message: "Wallet credited successfully",
        };
    }
}
