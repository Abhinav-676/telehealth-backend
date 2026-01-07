import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('prescriptions', {
        id: {type: 'bigserial', primaryKey: true},
        doctor_id: {type: 'bigint', notNull: true},
        user_id: {type: 'bigint', notNull: true},
        content: {type: 'text', notNull: true},
        token: {type: 'text', notNull: true},
        created_at: {type: 'timestamptz', notNull: true, default: 'now()'},
        updated_at: {type: 'timestamptz'}
    })

    pgm.createTrigger('prescriptions', 'tg_prescriptions_update', {
        when: 'BEFORE',
        operation: ['UPDATE', 'INSERT'],
        function: 'fn_updated_at',
        functionParams: [],
        level: 'ROW'
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTrigger('prescriptions', 'tg_prescriptions_update')
    pgm.dropTable('prescriptions')
}
