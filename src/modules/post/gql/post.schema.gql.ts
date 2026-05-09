import * as PostGQLArgs from "./post.args.gql.js";
import { postResolver, type PostResolver } from "./post.resolver.js";
import * as PostGQLTypes from "./post.types.gql.js";

export class PostGQLSchema {
    private postResolver: PostResolver;

    constructor() {
        this.postResolver = postResolver;
    }

    registerQuery() {
        return {
            postList: {
                type: PostGQLTypes.postList,
                args: PostGQLArgs.postList,
                resolve: this.postResolver.postList,
            },
        };
    }

    registerMutation() {
        return {};
    }
}

export const postGQLSchema = new PostGQLSchema();
