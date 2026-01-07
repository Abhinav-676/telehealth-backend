import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.sql(`ALTER DATABASE telehealth SET timezone TO 'Asia/Kolkata';`)
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.sql(`ALTER DATABASE telehealth SET timezone TO 'UTC';`)
}
