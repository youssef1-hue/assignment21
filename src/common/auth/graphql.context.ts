import mongoose from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../enums/index.js";
import type { GraphQLContext, IUser } from "../interfaces/index.js";

const { Types } = mongoose;

const parseUserFromAuthorization = (authorization?: string): Partial<IUser> => {
    const [, credentials] = authorization?.split(" ") ?? [];
    if (!credentials) {
        return {};
    }

    try {
        return JSON.parse(Buffer.from(credentials, "base64url").toString("utf8")) as Partial<IUser>;
    } catch {
        return {};
    }
};

interface GraphQLRequest {
    headers: {
        [key: string]: string | string[] | undefined | ((key: string) => string | null);
        get?: (key: string) => string | null;
    };
}

export const buildGraphQLContext = async (request: GraphQLRequest): Promise<GraphQLContext> => {
    const rawAuthorization = request.headers.get?.("authorization") ?? request.headers.authorization;
    const authorization = typeof rawAuthorization === "function" ? undefined : rawAuthorization;
    const userData = parseUserFromAuthorization(Array.isArray(authorization) ? authorization[0] : authorization);

    return {
        user: {
            _id: userData._id ?? new Types.ObjectId(),
            firstName: userData.firstName ?? "Route",
            lastName: userData.lastName ?? "Testing",
            slug: userData.slug ?? "route-testing",
            username: userData.username ?? "route_testing",
            email: userData.email ?? "route@example.com",
            gender: userData.gender ?? GenderEnum.MALE,
            provider: userData.provider ?? ProviderEnum.SYSTEM,
            role: userData.role ?? RoleEnum.USER,
            profileCoverPictures: [],
            friends: [],
        },
    };
};
