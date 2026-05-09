import {
    GraphQLEnumType,
    GraphQLID,
    GraphQLList,
    GraphQLNonNull,
    GraphQLObjectType,
    GraphQLString,
} from "graphql";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../../common/enums/index.js";

export const GenderGQLEnumType = new GraphQLEnumType({
    name: "GenderGQLEnumType",
    values: {
        Male: { value: GenderEnum.MALE },
        Female: { value: GenderEnum.FEMALE },
    },
});

export const ProviderGQLEnumType = new GraphQLEnumType({
    name: "ProviderGQLEnumType",
    values: {
        System: { value: ProviderEnum.SYSTEM },
        Google: { value: ProviderEnum.GOOGLE },
    },
});

export const RoleGQLEnumType = new GraphQLEnumType({
    name: "RoleGQLEnumType",
    values: {
        User: { value: RoleEnum.USER },
        Admin: { value: RoleEnum.ADMIN },
    },
});

export const user = new GraphQLObjectType({
    name: "OneUserType",
    fields: {
        _id: { type: new GraphQLNonNull(GraphQLID) },
        firstName: { type: new GraphQLNonNull(GraphQLString) },
        lastName: { type: new GraphQLNonNull(GraphQLString) },
        slug: { type: new GraphQLNonNull(GraphQLString) },
        username: { type: GraphQLString },
        email: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: GraphQLString },
        phone: { type: GraphQLString },
        profilePicture: { type: GraphQLString },
        profileCoverPictures: { type: new GraphQLList(GraphQLString) },
        DOB: { type: GraphQLString },
        deletedAt: { type: GraphQLString },
        restoredAt: { type: GraphQLString },
        confirmEmail: { type: GraphQLString },
        changeCredentialsTime: { type: GraphQLString },
        createdAt: { type: GraphQLString },
        updatedAt: { type: GraphQLString },
        gender: { type: GenderGQLEnumType },
        provider: { type: ProviderGQLEnumType },
        role: { type: RoleGQLEnumType },
        friends: { type: new GraphQLList(GraphQLID) },
    },
});

export const profile = new GraphQLNonNull(
    new GraphQLObjectType({
        name: "ProfileResponse",
        description: "",
        fields: {
            message: { type: new GraphQLNonNull(GraphQLString) },
            data: { type: user },
        },
    }),
);
