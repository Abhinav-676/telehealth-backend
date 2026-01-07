import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createTable('users', {
        id: {type: 'bigserial', primaryKey: true},
        is_blacklisted: {type: 'boolean', notNull: true, default: 'false'},
        username: {type: 'varchar(255)', notNull: true, unique: true},
        password: {type: 'varchar(255)', notNull: true},
        profile_img_url: {type: 'text'},
        first_name: {type: 'varchar(255)', notNull: true},
        middle_name: {type: 'varchar(255)', },
        last_name: {type: 'varchar(255)', notNull: true},
        email: {type: 'varchar(255)', notNull: true, unique: true},
        phone: {type: 'varchar(10)', notNull: true, unique: true},
        dob: {type: 'date', notNull: true},
        height: {type: 'smallint', },
        weight: {type: 'smallint', notNull: false, },
        created_at: {type: 'timestamptz', notNull: true, default:'now()'},
        updated_at: {type: 'timestamptz', }
    })

    pgm.createTrigger('users', 'tg_users_update', {
        when: 'BEFORE',
        operation: ['UPDATE', 'INSERT'],
        function: 'fn_updated_at',
        functionParams: [],
        level: 'ROW'
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTrigger('users', 'tg_users_update')
    pgm.dropTable('users')
}
