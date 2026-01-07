import { UniqueConstraintFail } from "../Error/UnqiueConstraintFail.js";
import { UserRepository, type UniqueUserParams } from "../repository/UserRepository.js";
import type { NewUser, UpdateUser } from "../db/schema.js";


export class UserService {
    constructor(
        private readonly userRepo: UserRepository,
    ) { }

    public async checkUserExist(data: NewUser | UpdateUser) {
        const { username, email, phone }: UniqueUserParams = data
        const fields: string[] = []

        const user = await this.userRepo.find({ username, email, phone })
        if (!user) {
            return
        }

        if ('username' in data && user.username == data.username) {
            fields.push('username')
        }
        if (user.email == data.email) {
            fields.push('email')
        }
        if (user.phone == data.phone) {
            fields.push('phone')
        }

        throw new UniqueConstraintFail(fields)
    }
}