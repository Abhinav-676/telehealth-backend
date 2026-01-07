import type { JSONRPCServer } from "json-rpc-2.0";
import type { Kysely } from "kysely";
import type { Database } from "../../db/schema.js";
import { DoctorRepository } from "../../repository/DoctorRepository.js";
import { DoctorService } from "../../service/DoctorService.js";
import { DoctorProcedure } from "../procedure/doctor.js";

export function mapDoctorProcedures(server: JSONRPCServer, dependencies: {
    db: Kysely<Database>,
    salt: number,
}) {
    const doctorRepo = new DoctorRepository(dependencies.db)
    const doctorService = new DoctorService(doctorRepo)
    const doctorProcedure = new DoctorProcedure(doctorRepo, doctorService)

    server.addMethod("findDoctor", (params) => doctorProcedure.find(params))
    server.addMethod("findAllDoctors", (params) => doctorProcedure.findAll(params))
    server.addMethod("createDoctor", (params) => doctorProcedure.create(params))
    server.addMethod("updateDoctor", (params) => doctorProcedure.update(params))
    server.addMethod("blacklistDoctor", (params) => doctorProcedure.blacklistDoctor(params))
    server.addMethod("removeBlacklistDoctor", (params) => doctorProcedure.removeBlacklistDoctor(params))
}
