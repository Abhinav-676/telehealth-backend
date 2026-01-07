import { Kysely } from "kysely";
import { Database, NewPrescription, UpdatePrescription } from "../db/schema";
import { handlePgError } from "../utils/handlePgError";


export class PrescriptionRepository {
    constructor(
        private db: Kysely<Database>    
    ) {}

    async find(id: string) {
        try {
            const prescription = await this.db.selectFrom('prescriptions')
                .selectAll()
                .where('id', '=', id)
                .executeTakeFirst()

            return prescription
        } catch (err) {
            throw handlePgError(err)
        }
    }

    async findAll(userId: string) {
        try {
            const prescriptions = await this.db.selectFrom('prescriptions')
                .selectAll()
                .where('user_id', '=', userId)
                .execute()
            
            return prescriptions
        } catch (err) {
            throw handlePgError(err)
        }
    }

    async create(data: NewPrescription) {
        try {
            const prescription = await this.db.insertInto('prescriptions')
                .values(data)
                .returningAll()
                .executeTakeFirstOrThrow()

            return prescription
        } catch (err) {
            throw handlePgError(err)
        }
    }
}