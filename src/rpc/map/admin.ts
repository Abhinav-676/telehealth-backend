import type { JSONRPCServer } from "json-rpc-2.0";
import type { Kysely } from "kysely";
import type { Database } from "../../db/schema.js";
import { AdminRepository } from "../../repository/AdminRepository.js";
import { AdminService } from "../../service/AdminService.js";
import { AdminProcedure } from "../procedure/admin.js";

export function mapAdminProcedures(server: JSONRPCServer, dependencies: {
    db: Kysely<Database>,
    salt: number
}) {
    const adminRepo = new AdminRepository(dependencies.db)
    const adminService = new AdminService(adminRepo)
    const adminProcedure = new AdminProcedure(adminRepo, adminService)

    server.addMethod("findAdmin", (params) => adminProcedure.find(params))
    server.addMethod("findAllAdmins", () => adminProcedure.findAll())
    server.addMethod("createAdmin", (params) => adminProcedure.create(params))
    server.addMethod("updateAdmin", (params) => adminProcedure.update(params))
}
