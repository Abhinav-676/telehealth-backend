import { Kysely } from "kysely";
import { Database, NewAppointment, UpdateAppointment } from "../db/schema";
import { handlePgError } from "../utils/handlePgError";


export type UniqueAppointmentParams = {
    id: string | bigint | number
}

export class AppointmentRepository {
    constructor(
        private db: Kysely<Database>
    ) { }

    async find(params: UniqueAppointmentParams) {
        try {
            const appointment = await this.db.selectFrom('appointments')
                .selectAll()
                .where('id', '=', String(params.id))
                .executeTakeFirst()

            return appointment
        } catch (err) {
            throw handlePgError(err)
        }
    }

    async findAll(userId: string) {
        try {
            const appointments = await this.db.selectFrom('appointments')
                .selectAll()
                .where('user_id', '=', userId)
                .execute()

            return appointments
        } catch (err) {
            throw handlePgError(err)
        }
    }

    async create(data: NewAppointment) {
        try {
            const appointment = await this.db.insertInto('appointments')
                .values(data)
                .returningAll()
                .executeTakeFirstOrThrow()

            return appointment
        } catch (err) {
            throw handlePgError(err)
        }
    }

    async update(data: UpdateAppointment, appointmentId: string) {
        try {
            const appointment = await this.db.updateTable('appointments')
                .set(data)
                .where('id', '=', appointmentId)
                .returningAll()
                .executeTakeFirstOrThrow()
            
                return appointment
        } catch (err) {
            throw handlePgError(err)
        }
    }
}