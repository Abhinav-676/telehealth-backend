import type { JSONRPCServer } from "json-rpc-2.0";
import type { Kysely } from "kysely";
import type { Database } from "../../db/schema.js";
import { DomainRepository } from "../../repository/DomainRepository.js";
import { DomainProcedure } from "../procedure/domain.js";
import { DomainService } from "../../service/DomainService.js";


export function mapDomainProcedures(server: JSONRPCServer, dependencies: {
    db: Kysely<Database>,
    salt: number
}) {
    const domainRepo = new DomainRepository(dependencies.db)
    const domainService = new DomainService(domainRepo)
    const domainProcedure = new DomainProcedure(domainRepo, domainService)

    server.addMethod("createDomain", (params) => domainProcedure.create(params))
    server.addMethod("updateDomain", (params) => domainProcedure.update(params))
    server.addMethod("findAllDomains", () => domainProcedure.findAll())
}