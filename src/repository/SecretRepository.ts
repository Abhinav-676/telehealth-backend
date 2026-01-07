import { Kysely } from "kysely";
import { Database } from "../db/schema";
import { handlePgError } from "../utils/handlePgError";


export class SecretRepository {
    constructor(
        private db: Kysely<Database>
    ) {}

    async find(doctorId: string) {
        try {
            const secret = await this.db.selectFrom('secrets')
                .selectAll()
                .where('doctor_id', '=', doctorId)
                .executeTakeFirst()
            return secret
        } catch (err) {
            throw handlePgError(err)
        }
    }
}