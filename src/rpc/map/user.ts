import type { JSONRPCServer } from "json-rpc-2.0";
import type { Kysely } from "kysely";
import type { Database } from "../../db/schema.js";
import { UserRepository } from "../../repository/UserRepository.js";
import { UserProcedure } from "../procedure/user.js";
import { UserService } from "../../service/UserService.js";


export function mapUserProcedures(server: JSONRPCServer, dependencies: {
    db: Kysely<Database>,
    salt: number
}) {
    const userRepo = new UserRepository(dependencies.db)
    const userService = new UserService(userRepo)
    const userProcedure = new UserProcedure(userRepo, userService)

    server.addMethod("createUser", (params) => userProcedure.create(params))
    server.addMethod("updateUser", (params) => userProcedure.update(params))
    server.addMethod("findUser", (params) => userProcedure.find(params))
    server.addMethod("findAllUsers", (params) => userProcedure.findAll(params))
    server.addMethod('validateUserPassword', (params) => userProcedure.validatePassword(params))
    server.addMethod("addMedicalReport", (params) => userProcedure.addMedicalReport(params))
    server.addMethod("getMedicalReports", (params) => userProcedure.getMedicalReports(params))
    server.addMethod("updateMedicalReport", (params) => userProcedure.updateMedicalReport(params))
    server.addMethod("deleteMedicalReport", (params) => userProcedure.deleteMedicalReport(params))
    server.addMethod("blacklistUser", (params) => userProcedure.blacklistUser(params))
    server.addMethod("removeBlacklistUser", (params) => userProcedure.removeBlacklistUser(params))
}