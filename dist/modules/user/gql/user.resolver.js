import userService, {} from "../user.service.js";
export class UserResolver {
    userService;
    constructor() {
        this.userService = userService;
    }
    welcome = async (_parent, _args) => {
        const data = await this.userService.profile({});
        return { message: "Hello", data };
    };
}
export const userResolver = new UserResolver();
