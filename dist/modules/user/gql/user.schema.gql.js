import { GraphQLString } from "graphql";
import * as UserGQLArgs from "./user.args.gql.js";
import { userResolver } from "./user.resolver.js";
import * as UserGQLTypes from "./user.types.gql.js";
export class UserGQLSchema {
    userResolver;
    constructor() {
        this.userResolver = userResolver;
    }
    registerQuery() {
        return {
            welcome: {
                description: "test welcome point",
                type: UserGQLTypes.profile,
                args: UserGQLArgs.welcome,
                resolve: this.userResolver.welcome,
            },
        };
    }
    registerMutation() {
        return {
            like: {
                type: GraphQLString,
                description: "test welcome point",
                resolve: () => {
                    return "Hello";
                },
            },
        };
    }
}
export const userGQLSchema = new UserGQLSchema();
