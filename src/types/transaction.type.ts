import { ITimestamps } from "./common.type";
import { TransactionStatus, TransactionType } from "../utils/enum.utils";

export interface ITransaction extends ITimestamps {
    _id?: string;
    userId: string;
    paymentId?: string;
    type: TransactionType;
    status: TransactionStatus;
    amount: number;
    description: string;
    metadata?: Record<string, string | number | boolean | Date | object>;
}
