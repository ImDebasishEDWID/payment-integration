import { PaymentChannel } from "../utils/enum.utils";

export interface PaymentOutput {
    orderId: string;
    amount: number;
    paymentLink: string;
    reqData?: object;
    respData?: object;
    channel?: PaymentChannel;
}
