import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('domains', {
        id: {type: 'serial', primaryKey: true},
        name: {type: 'varchar(255)', unique: true, notNull: true}
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTable('domains')
}
