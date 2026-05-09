import type { Types } from "mongoose";
import type { IUser } from "./user.interface.js";

export interface IPost {
    _id: Types.ObjectId;
    content: string;
    attachments: string[];
    likes: Types.ObjectId[] | IUser[];
    createdBy: Types.ObjectId | IUser;
    createdAt?: Date;
    updatedAt?: Date;
}
