/* eslint-disable @typescript-eslint/no-explicit-any */
import EnvData from "../../data/env.data";
import { PaymentInput } from "../../types/payment.input.type";
import { MethodResponseType } from "../../types/method-response.type";
import { PaymentOutput } from "../../types/payment.output.type";
import { PaymentType } from "../../types/payment.type";
import { PaymentMethod } from "../../utils/enum.utils";
import { Cashfree, CFEnvironment, OrderEntity } from "cashfree-pg";

export default class CashfreeController {
    public static instance: CashfreeController = new CashfreeController();
    private cashfree: Cashfree = new Cashfree(EnvData.CASHFREE_ENV === "sandbox" ? CFEnvironment.SANDBOX : CFEnvironment.PRODUCTION, EnvData.CASHFREE_APP_ID, EnvData.CASHFREE_APP_SECRET);
    private constructor() {}

    public async createOrder(data: PaymentInput, paymentMethod: PaymentMethod): Promise<MethodResponseType<PaymentOutput | null>> {
        try {
            const order = await this.cashfree.PGCreateOrder({
                order_amount: data.amount,
                order_currency: data.currency,
                order_id: data.orderId,
                customer_details: {
                    customer_id: data.customerDetails?.id || "",
                    customer_phone: data.customerDetails?.phone || "",
                },
                order_meta: {
                    return_url: EnvData.CASHFREE_RETURN_URL,
                },
            });
            if (!order.status) {
                return {
                    status: false,
                    message: "Payment Failed",
                };
            }
            if (!order.data) {
                return {
                    status: false,
                    message: "Payment Failed",
                };
            }

            if (!order.data?.payment_session_id) {
                return {
                    status: false,
                    message: "Payment Failed",
                };
            }

            let paymentMethodData: any = {};
            if (paymentMethod === PaymentMethod.NET_BANKING) {
                paymentMethodData = {
                    netbanking: {
                        channel: "link",
                        netbanking_bank_code: 3021,
                    },
                };
            } else if (paymentMethod === PaymentMethod.UPI) {
                paymentMethodData = {
                    upi: {
                        channel: "link",
                    },
                };
            } else if (paymentMethod === PaymentMethod.QR) {
                paymentMethodData = {
                    upi: {
                        channel: "qrcode",
                    },
                };
            } else if (paymentMethod === PaymentMethod.CARD) {
                paymentMethodData = {
                    card: {
                        channel: "post",
                        card_number: data.cardNumber,
                        card_expiry_mm: data.cardExpiryMonth,
                        card_expiry_yy: data.cardExpiryYear,
                        card_cvv: data.cardCvv,
                    },
                };
            }

            const orderPayRequest = await this.cashfree.PGPayOrder({
                payment_session_id: order.data.payment_session_id,
                payment_method: paymentMethodData,
            });
            if (!orderPayRequest.status) {
                return {
                    status: false,
                    message: "Payment Failed",
                };
            }
            if (!orderPayRequest.data) {
                return {
                    status: false,
                    message: "Payment Failed",
                };
            }

            let paymentLink = "";
            if (paymentMethod === PaymentMethod.NET_BANKING) {
                paymentLink = (orderPayRequest.data as any)?.data?.url || "";
            } else if (paymentMethod === PaymentMethod.UPI) {
                paymentLink = (orderPayRequest.data as any)?.data?.payload?.default || "";
            } else if (paymentMethod === PaymentMethod.QR) {
                paymentLink = (orderPayRequest.data as any)?.data?.payload?.qrcode || "";
            }

            const paymentResponse: PaymentOutput = {
                orderId: order.data.order_id || "",
                amount: order.data.order_amount || 0,
                paymentLink: paymentLink,
                reqData: order.data,
                respData: orderPayRequest.data,
            };

            return {
                status: true,
                message: "Order created successfully",
                data: paymentResponse,
            };
        } catch (error: any) {
            console.log(error?.response?.data?.message);

            return {
                status: false,
                message: error?.response?.data?.message || "Payment Failed",
            };
        }
    }

    public async statusCheck(data: PaymentType): Promise<MethodResponseType<OrderEntity | null>> {
        try {
            const order = await this.cashfree.PGFetchOrder(data.orderId || "");

            if (!order.status) {
                return {
                    status: false,
                    message: "Failed to get order",
                };
            }
            if (!order.data) {
                return {
                    status: false,
                    message: "Failed to get order",
                };
            }
            return {
                status: true,
                message: "Order created successfully",
                data: order.data,
            };
        } catch (error) {
            console.log(error);

            return {
                status: false,
                message: "Payment Failed",
            };
        }
    }
}
