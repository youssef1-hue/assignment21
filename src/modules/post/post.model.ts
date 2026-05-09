import mongoose from "mongoose";
import type { IPost } from "../../common/interfaces/index.js";

const { model, Schema } = mongoose;

const postSchema = new Schema<IPost>(
    {
        content: { type: String, required: true, minlength: 1, maxlength: 5000 },
        attachments: [{ type: String }],
        likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    },
    { timestamps: true },
);

export const PostModel = model<IPost>("Post", postSchema);
