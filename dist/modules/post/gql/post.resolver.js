import postService, {} from "../post.service.js";
export class PostResolver {
    postService;
    constructor() {
        this.postService = postService;
    }
    postList = async (_parent, args, context) => {
        const data = await this.postService.postList(args, context.user);
        return { message: "Done", data };
    };
}
export const postResolver = new PostResolver();
