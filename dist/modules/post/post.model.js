import mongoose from "mongoose";
const { model, Schema } = mongoose;
const postSchema = new Schema({
    content: { type: String, required: true, minlength: 1, maxlength: 5000, trim: true },
    attachments: [{ type: String }],
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });
export const PostModel = model("Post", postSchema);
