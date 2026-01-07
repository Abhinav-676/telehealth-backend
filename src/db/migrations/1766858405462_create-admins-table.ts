import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('admins', {
        id: { type: 'bigserial', primaryKey: true },
        employee_id: { type: 'varchar(255)', notNull: true, unique: true },
        profile_img_url: { type: 'text', },
        password: { type: 'varchar(255)', notNull: true },
        first_name: { type: 'varchar(255)', notNull: true },
        middle_name: { type: 'varchar(255)' },
        last_name: { type: 'varchar(255)', notNull: true },
        email: { type: 'varchar(255)', notNull: true, unique: true },
        created_at: { type: 'timestamptz', notNull: true, default: 'now()' },
        updated_at: { type: 'timestamptz' }
    })

    pgm.createTrigger('admins', 'tg_admins_update', {
        when: 'BEFORE',
        operation: ['UPDATE', 'INSERT'],
        function: 'fn_updated_at',
        functionParams: [],
        level: 'ROW'
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTrigger('admins', 'tg_admins_update')
    pgm.dropTable('admins')
}
