import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('appointments', {
        id: {type: 'bigserial', primaryKey: true},
        doctor_id: {type: 'bigint', notNull: true, references: 'doctors(id)'},
        user_id: {type: 'bigint', notNull: true, references: 'users(id)'},
        appointment_at: {type: 'timestamptz', notNull: true},
        is_attended: {type: 'boolean', default: null},
        created_at: {type: 'timestamptz', notNull: true, default: 'now()'},
        updated_at: {type: 'timestamptz'}
    })

    pgm.createTrigger('appointments', 'tg_appointments_update', {
        when: 'BEFORE',
        operation: ['UPDATE', 'INSERT'],
        function: 'fn_updated_at',
        functionParams: [],
        level: 'ROW'
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTrigger('appointments', 'tg_appointments_update')
    pgm.dropTable('appointments')
}
