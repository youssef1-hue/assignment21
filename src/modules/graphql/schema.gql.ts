import { GraphQLObjectType, GraphQLSchema } from "graphql";
import { postGQLSchema } from "../post/index.js";
import { userGQLSchema } from "../user/index.js";

const query = new GraphQLObjectType({
    name: "RootSchemaQuery",
    description: "optional text to enhance understand api",
    fields: {
        ...userGQLSchema.registerQuery(),
        ...postGQLSchema.registerQuery(),
    },
});

const mutation = new GraphQLObjectType({
    name: "RootSchemaMutation",
    description: "optional text to enhance understand api",
    fields: {
        ...userGQLSchema.registerMutation(),
        ...postGQLSchema.registerMutation(),
    },
});

export const schema = new GraphQLSchema({ query, mutation });
