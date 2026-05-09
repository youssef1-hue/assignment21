import {
    GraphQLID,
    GraphQLList,
    GraphQLNonNull,
    GraphQLObjectType,
    GraphQLString,
} from "graphql";
import { user } from "../../user/gql/user.types.gql.js";

export const post = new GraphQLObjectType({
    name: "OnePostType",
    fields: {
        _id: { type: new GraphQLNonNull(GraphQLID) },
        content: { type: new GraphQLNonNull(GraphQLString) },
        attachments: { type: new GraphQLList(GraphQLString) },
        likes: { type: new GraphQLList(GraphQLID) },
        createdBy: { type: user },
        createdAt: { type: GraphQLString },
        updatedAt: { type: GraphQLString },
    },
});

export const postList = new GraphQLObjectType({
    name: "PostListResponse",
    fields: {
        message: { type: new GraphQLNonNull(GraphQLString) },
        data: { type: new GraphQLList(post) },
    },
});
