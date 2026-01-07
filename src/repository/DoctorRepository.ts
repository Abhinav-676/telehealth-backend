import { type Expression, Kysely } from "kysely";
import type { Database, NewDoctor, UpdateDoctor } from "../db/schema.js";
import type { SqlBool } from "kysely";
import { handlePgError } from "../utils/handlePgError.js";
import { uniqueId } from "lodash";

export type UniqueDoctorParams = {
    id?: string | number | bigint | undefined,
    globalId?: string,
    email?: string,
    phone?: string
}

export class DoctorRepository {
    constructor(
        private db: Kysely<Database>
    ) { }

    public async find(param: UniqueDoctorParams) {
        const { id, globalId, email, phone } = param

        try {
            const user = await this.db.selectFrom('doctors')
                .selectAll()
                .where((eb) => {
                    const ors: Expression<SqlBool>[] = []

                    if (id) {
                        ors.push(eb('id', '=', String(id)))
                    }
                    if (globalId) {
                        ors.push(eb('global_id', '=', globalId))
                    }
                    if (email) {
                        ors.push(eb('email', '=', email))
                    }
                    if (phone) {
                        ors.push(eb('phone', '=', phone))
                    }

                    return eb.or(ors)
                })
                .executeTakeFirst()

            return user
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async findAll({
        status
    }: {
        status?: 'waiting' | 'verified' | 'blacklisted'
    }) {
        try {
            const doctors = await this.db.selectFrom('doctors')
                .selectAll()
                .where((eb) => {
                    if (status) {
                        return eb('status', '=', status)
                    }
                    return eb('status', '!=', null)
                })
                .execute()

            return doctors
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async create(data: NewDoctor) {
        try {
            const doctor = await this.db.insertInto('doctors')
                .values(data)
                .returningAll()
                .executeTakeFirstOrThrow()

            const key = uniqueId()
            await this.db.insertInto('secrets')
                .values({doctor_id: doctor.id, sign_key: key})
                .execute()
            
            return doctor
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async update(data: UpdateDoctor, id: string) {
        try {
            const doctor = await this.db.updateTable('doctors')
                .set(data)
                .where('id', '=', id)
                .returningAll()
                .executeTakeFirstOrThrow()

            return doctor
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }
}