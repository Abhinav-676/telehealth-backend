import { Kysely, type Expression } from "kysely";
import type { Database, NewDomain, UpdateDomain } from "../db/schema.js";
import { handlePgError } from "../utils/handlePgError.js";
import type { SqlBool } from "kysely";


export type UniqueDomainParams = {
    id?: number
    name?: string
}

export class DomainRepository {
    constructor(
        private db: Kysely<Database>
    ) { }

    public async find(param: UniqueDomainParams) {
        try {
            const domain = await this.db.selectFrom('domains')
                .selectAll()
                .where((eb) => {
                    const ors: Expression<SqlBool>[] = []

                    if (param.id) {
                        ors.push(eb('id', '=', param.id))
                    }

                    if (param.name) {
                        ors.push(eb('name', '=', param.name))
                    }

                    return eb.or(ors)
                })
                .executeTakeFirst()

            return domain
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async findAll() {
        try {
            const domains = await this.db.selectFrom('domains')
                .selectAll()
                .execute()

            return domains
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async create(data: NewDomain) {
        try {
            const domain = this.db.insertInto('domains')
                .values(data)
                .returningAll()
                .executeTakeFirstOrThrow()

            return domain
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async update(data: UpdateDomain, id: number) {
        try {
            const domain = await this.db.updateTable('domains')
                .set(data)
                .where('id', '=', id)
                .returningAll()
                .executeTakeFirstOrThrow()

            return domain
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }
}