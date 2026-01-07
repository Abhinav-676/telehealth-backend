import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('medical_reports', {
        id: { type: 'bigserial', primaryKey: true },
        user_id: { type: 'bigint', notNull: true, references: 'users(id)', onDelete: 'CASCADE' },
        title: { type: 'varchar(255)', notNull: true },
        file_url: { type: 'text', notNull: true },
        created_at: { type: 'timestamptz', notNull: true, default: 'now()' },
        updated_at: { type: 'timestamptz', notNull: true, default: 'now()' }
    })

    pgm.createTrigger('medical_reports', 'tg_medical_reports_update', {
        when: 'BEFORE',
        operation: ['UPDATE', 'INSERT'],
        function: 'fn_updated_at',
        functionParams: [],
        level: 'ROW'
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTrigger('medical_reports', 'tg_medical_reports_update')
    pgm.dropTable('medical_reports')
}
