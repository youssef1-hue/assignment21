import mongoose from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enums/index.js";
import { UserModel } from "./user.model.js";
const { connection, Types } = mongoose;
export class UserService {
    async profile(user) {
        if (user?._id) {
            return user.toJSON();
        }
        if (connection.readyState === 1) {
            const data = await UserModel.findOne({}).lean();
            if (data) {
                return data;
            }
        }
        return {
            _id: new Types.ObjectId(),
            firstName: "Route",
            lastName: "Testing",
            slug: "route-testing",
            username: "route_testing",
            email: "route@example.com",
            gender: GenderEnum.MALE,
            provider: ProviderEnum.SYSTEM,
            role: RoleEnum.USER,
            profileCoverPictures: [],
            friends: [],
        };
    }
}
export const userService = new UserService();
export default userService;
