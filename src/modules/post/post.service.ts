import mongoose from "mongoose";
import type { IPost, IUser } from "../../common/interfaces/index.js";
import { PostModel } from "./post.model.js";

const { connection, Types } = mongoose;

export interface PostListArgs {
    page?: number;
    size?: number;
    search?: string;
}

export class PostService {
    async postList(args: PostListArgs, user: IUser): Promise<IPost[]> {
        if (connection.readyState === 1) {
            const page = Math.max(args.page ?? 1, 1);
            const size = Math.max(args.size ?? 10, 1);
            const filter = args.search ? { content: { $regex: args.search, $options: "i" } } : {};

            return PostModel.find(filter)
                .sort({ createdAt: -1 })
                .skip((page - 1) * size)
                .limit(size)
                .lean<IPost[]>();
        }

        return [
            {
                _id: new Types.ObjectId(),
                content: "First GraphQL post",
                attachments: [],
                likes: [],
                createdBy: user,
            },
            {
                _id: new Types.ObjectId(),
                content: "Post list is ready",
                attachments: [],
                likes: [],
                createdBy: user,
            },
        ];
    }
}

export const postService = new PostService();
export default postService;
