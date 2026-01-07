import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('secrets', {
        doctor_id: {type: 'bigint', primaryKey: true},
        sign_key: {type: 'varchar(255)', notNull: true}
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTable('secrets')
}
