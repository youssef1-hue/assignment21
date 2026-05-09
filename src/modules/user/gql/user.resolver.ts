import type { HydratedDocument } from "mongoose";
import type { IUser } from "../../../common/interfaces/index.js";
import userService, { type UserService } from "../user.service.js";

export class UserResolver {
    private userService: UserService;

    constructor() {
        this.userService = userService;
    }

    welcome = async (
        _parent: unknown,
        _args: { search?: string },
    ): Promise<{ message: string; data: IUser }> => {
        const data = await this.userService.profile({} as HydratedDocument<IUser>);

        return { message: "Hello", data };
    };
}

export const userResolver = new UserResolver();
