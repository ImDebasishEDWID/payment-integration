import mongoose, { Schema } from "mongoose";
import { TransactionStatus, TransactionType } from "../../utils/enum.utils";
import { ITransaction } from '../../types/transaction.type';

const TransactionSchema = new Schema<ITransaction>(
    {
        userId: { type: String, required: true, ref: "User" },
        paymentId: { type: String, ref: "Payment", index: true, sparse: true },
        type: { type: String, enum: Object.values(TransactionType), required: true },
        status: { type: String, enum: Object.values(TransactionStatus), required: true },
        amount: { type: Number, required: true },
        description: { type: String, required: true },
        metadata: { type: Schema.Types.Mixed },
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

TransactionSchema.index({ userId: 1, createdAt: -1 });

export const TransactionModel = mongoose.model<ITransaction>("Transaction", TransactionSchema);
