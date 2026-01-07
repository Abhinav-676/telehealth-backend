import { type Expression, Kysely } from "kysely";
import { type Database, type NewAdmin, type UpdateAdmin } from "../db/schema.js";
import { type SqlBool } from "kysely";
import { handlePgError } from "../utils/handlePgError.js";

export type UniqueAdminParams = {
    id?: string | bigint | number,
    employeeId?: string,
    email?: string,
}

export class AdminRepository {
    constructor(
        private db: Kysely<Database>
    ) { }

    public async find(param: UniqueAdminParams) {
        const { id, employeeId, email } = param

        try {
            const admin = await this.db.selectFrom('admins')
                .selectAll()
                .where((eb) => {
                    const ors: Expression<SqlBool>[] = []

                    if (id) {
                        ors.push(eb('id', '=', String(id)))
                    }
                    if (employeeId) {
                        ors.push(eb('employee_id', '=', employeeId))
                    }
                    if (email) {
                        ors.push(eb('email', '=', email))
                    }

                    return eb.or(ors)
                })
                .executeTakeFirst()

            return admin
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async findAll() {
        try {
            const admins = await this.db.selectFrom('admins')
                .selectAll()
                .execute()

            return admins
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async create(data: NewAdmin) {
        try {
            const admin = await this.db.insertInto('admins')
                .values(data)
                .returningAll()
                .executeTakeFirstOrThrow()

            return admin
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async update(data: UpdateAdmin, id: string) {
        try {
            const admin = await this.db.updateTable('admins')
                .set(data)
                .where('id', '=', id)
                .returningAll()
                .executeTakeFirstOrThrow()

            return admin
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }
}