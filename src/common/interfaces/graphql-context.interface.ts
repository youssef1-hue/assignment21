import type { IUser } from "./user.interface.js";

export interface GraphQLContext {
    [key: string]: unknown;
    [key: number]: unknown;
    [key: symbol]: unknown;
    user: IUser;
}
