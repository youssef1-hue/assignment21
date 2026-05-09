import mongoose from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/index.js";
import type { IUser } from "../../common/interfaces/index.js";

const { model, Schema } = mongoose;

const userSchema = new Schema<IUser>(
    {
        firstName: { type: String, required: true, minlength: 3, maxlength: 30 },
        lastName: { type: String, required: true, minlength: 3, maxlength: 30 },
        username: { type: String },
        email: { type: String, required: true, unique: true},
        password: { type: String },
        phone: { type: String },
        profilePicture: { type: String },
        profileCoverPictures: [{ type: String }],
        DOB: { type: Date },
        deletedAt: { type: Date },
        restoredAt: { type: Date },
        confirmEmail: { type: Date },
        changeCredentialsTime: { type: Date },
        gender: { type: String, enum: Object.values(GenderEnum), default: GenderEnum.MALE },
        provider: { type: String, enum: Object.values(ProviderEnum), default: ProviderEnum.SYSTEM },
        role: { type: String, enum: Object.values(RoleEnum), default: RoleEnum.USER },
        friends: [{ type: Schema.Types.ObjectId, ref: "User" }],
    },
    { timestamps: true },
);

export const UserModel = model<IUser>("User", userSchema);
