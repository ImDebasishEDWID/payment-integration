import mongoose, { Schema } from "mongoose";
import UserType from "../../types/user.type";

const UserSchema = new Schema<UserType>(
    {
        name: { type: String, required: true },
        email: { type: String, unique: true, sparse: true },
        mobile: { type: String, required: true, unique: true },
        address: { type: String },
        isPaidUser:{type:Boolean, default: false},
        fcmToken: { type: String },
        walletBalance: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },

        // Compatibility fields
        password: { type: String },
        isDeleted: { type: Boolean, default: false },
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

export const UserDb = mongoose.model<UserType>("User", UserSchema);
