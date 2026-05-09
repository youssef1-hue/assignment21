import { GraphQLString } from "graphql";
import * as UserGQLArgs from "./user.args.gql.js";
import { userResolver, type UserResolver } from "./user.resolver.js";
import * as UserGQLTypes from "./user.types.gql.js";

export class UserGQLSchema {
    private userResolver: UserResolver;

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
                resolve: (): string => {
                    return "Hello";
                },
            },
        };
    }
}

export const userGQLSchema = new UserGQLSchema();
