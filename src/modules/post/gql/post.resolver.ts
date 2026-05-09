import type { GraphQLContext, IPost } from "../../../common/interfaces/index.js";
import postService, { type PostListArgs, type PostService } from "../post.service.js";

export class PostResolver {
    private postService: PostService;

    constructor() {
        this.postService = postService;
    }

    postList = async (
        _parent: unknown,
        args: PostListArgs,
        context: GraphQLContext,
    ): Promise<{ message: string; data: IPost[] }> => {
        const data = await this.postService.postList(args, context.user);

        return { message: "Done", data };
    };
}

export const postResolver = new PostResolver();
