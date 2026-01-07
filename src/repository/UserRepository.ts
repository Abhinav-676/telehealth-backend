import { type Expression, Kysely } from "kysely";
import { type Database, type NewMedicalReport, type NewUser, type UpdateMedicalReport, type UpdateUser } from "../db/schema.js";
import { type SqlBool } from "kysely";
import { handlePgError } from "../utils/handlePgError.js";

export type UniqueUserParams = {
    id?: string | number | bigint | undefined,
    username?: string,
    email?: string,
    phone?: string
}

export class UserRepository {
    constructor(
        private db: Kysely<Database>
    ) { }

    public async find(param: UniqueUserParams) {
        const { id, username, email, phone } = param

        try {
            const user = await this.db.selectFrom('users')
                .selectAll()
                .where((eb) => {
                    const ors: Expression<SqlBool>[] = []

                    if (id) {
                        ors.push(eb('id', '=', String(id)))
                    }
                    if (username) {
                        ors.push(eb('username', '=', username))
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
        isBlackListed
    }: {
        isBlackListed?: boolean
    }) {
        try {
            const users = await this.db.selectFrom('users')
                .selectAll()
                .where((eb) => {
                    const ands: Expression<SqlBool>[] = []
                    if (isBlackListed !== undefined) {
                        ands.push(eb('is_blacklisted', '=', isBlackListed))
                    }
                    return eb.and(ands)
                })
                .execute()

            return users
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async create(data: NewUser) {
        try {
            const user = await this.db.insertInto('users')
                .values(data)
                .returningAll()
                .executeTakeFirstOrThrow()

            return user
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async update(data: UpdateUser, id: string) {
        try {
            const user = await this.db.updateTable('users')
                .set(data)
                .where('id', '=', id)
                .returningAll()
                .executeTakeFirstOrThrow()

            return user
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async addMedicalReport(data: NewMedicalReport) {
        try {
            const mr = await this.db.insertInto('medical_reports')
                .values(data)
                .returningAll()
                .executeTakeFirstOrThrow()
            return mr
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async getMedicalReports(userId: string) {
        try {
            const medicalReports = await this.db.selectFrom('medical_reports')
                .selectAll()
                .where('user_id', '=', userId)
                .execute()

            return medicalReports
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async updateMedicalReport(data: UpdateMedicalReport, id: string) {
        try {
            const medicalReport = await this.db.updateTable('medical_reports')
                .set(data)
                .where('id', '=', id)
                .returningAll()
                .executeTakeFirstOrThrow()

            return medicalReport
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }

    public async deleteMedicalReport(id: string) {
        try {
            await this.db.deleteFrom('medical_reports')
                .where('id', '=', id)
                .execute()
        } catch (err) {
            handlePgError(err)
            throw err
        }
    }
}