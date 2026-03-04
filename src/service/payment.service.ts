import { OrderEntity } from "cashfree-pg";
import CashfreeController from "../controllers/payment/cashfree.controller";
import PaymentDb from "../db/mongo/payment.mongo";
import { MethodResponseType } from "../types/method-response.type";
import { PaymentInput } from "../types/payment.input.type";
import { PaymentOutput } from "../types/payment.output.type";
import { PaymentMethod, PaymentChannel, PaymentStatus } from "../utils/enum.utils";
import WalletController from "../controllers/payment/wallet.controller";
import PackageController from "../controllers/payment/package.controller";

export default class PaymentService {
    public static instance: PaymentService = new PaymentService();
    private constructor() {}

    public async payment(data: PaymentInput, paymentMethod: PaymentMethod): Promise<MethodResponseType<PaymentOutput | null>> {
        const respData: MethodResponseType<PaymentOutput | null> = await CashfreeController.instance.createOrder(data, paymentMethod);
        if (respData.status) {
            respData.data!.channel = PaymentChannel.CASHFREE;
        }
        return respData;
    }

    public async checkPaymentStatus(): Promise<void> {
        const pendingPayments = await PaymentDb.find({ paymentStatus: PaymentStatus.PROCESSING });
        for (const payment of pendingPayments) {
            if (payment.channel === PaymentChannel.CASHFREE) {
                const respData: MethodResponseType<OrderEntity | null> = await CashfreeController.instance.statusCheck(payment);

                if (respData.status) {
                    if (respData.data!.order_status === "PAID") {
                        payment.paymentStatus = PaymentStatus.COMPLETED;
                        await payment.save();
                    }
                    if (respData.data!.order_status === "FAILED") {
                        payment.paymentStatus = PaymentStatus.FAILED;
                        await payment.save();
                    }
                    if (respData.data!.order_status === "REFUNDED") {
                        payment.paymentStatus = PaymentStatus.REFUNDED;
                        await payment.save();
                    }
                    if (respData.data!.order_status === "CANCELLED") {
                        payment.paymentStatus = PaymentStatus.CANCELLED;
                        await payment.save();
                    }
                    if (respData.data!.order_status === "EXPIRED") {
                        payment.paymentStatus = PaymentStatus.CANCELLED;
                        await payment.save();
                    }
                    if (payment.packageId) {
                        PackageController.instance.onStatusChange(payment);
                    } else {
                        WalletController.instance.onStatusChange(payment);
                    }
                }
            }
        }
    }
}
