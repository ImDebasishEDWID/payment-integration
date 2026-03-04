import { Schema } from "mongoose";
import { PaymentChannel, PaymentStatus } from "../utils/enum.utils";

export type PaymentType = {
    _id?: string;
    orderId: string;
    userId: Schema.Types.ObjectId | string;
    jobId?: Schema.Types.ObjectId | string;
    packageId?: Schema.Types.ObjectId | string;
    channel: PaymentChannel;
    amountPaid: number;
    paymentStatus: PaymentStatus;
    payloadData: object;
    responseData?: object;
    createdAt?: Date;
    updatedAt?: Date;
};

export type PaymentCreateResponseType = {
    paymentId: string;
    paymentChannel: PaymentChannel;
    paymentUrl?: string;
};
