import type { Types } from "mongoose";
import type { GenderEnum, ProviderEnum, RoleEnum } from "../enums/index.js";

export interface IUser {
    _id: Types.ObjectId;
    firstName: string;
    lastName: string;
    slug: string;
    username?: string;
    email: string;
    password?: string;
    phone?: string;
    profilePicture?: string;
    profileCoverPictures?: string[];
    DOB?: Date;
    deletedAt?: Date;
    restoredAt?: Date;
    confirmEmail?: Date;
    changeCredentialsTime?: Date;
    createdAt?: Date;
    updatedAt?: Date;
    gender: GenderEnum;
    provider: ProviderEnum;
    role: RoleEnum;
    friends?: Types.ObjectId[] | IUser[];
}
