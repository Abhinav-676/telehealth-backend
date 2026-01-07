import { PostgresDialect, Kysely } from 'kysely'
import { Pool } from 'pg'
import { type Database } from '../db/schema.js'

export async function bootstrap() {
    const SALT = 10
    const token = process.env.TOKEN
    const dialect = new PostgresDialect({
        pool: new Pool({
            connectionString: process.env.DATABASE_URL
        })
    })

    const db = new Kysely<Database>({
        dialect
    })

    return {
        db,
        SALT,
        token
    }
}
