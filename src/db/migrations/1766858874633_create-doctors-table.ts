import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.addType('doctor_status', ['waiting', 'verified', 'blacklisted'])

    pgm.createTable('doctors', {
        id: {type: 'bigserial', primaryKey: true},
        status: {type: 'doctor_status', notNull: true, default: 'waiting'},
        global_id: {type: 'varchar(255)', notNull: true, unique: true},
        password: {type: 'varchar(255)', notNull: true},
        profile_img_url: {type: 'text', },
        first_name: {type: 'varchar(255)', notNull: true},
        middle_name: {type: 'varchar(255)'},
        last_name: {type: 'varchar(255)', notNull: true},
        email: {type: 'varchar(255)', notNull: true, unique: true},
        phone: {type: 'varchar(10)', notNull: true, unique: true},
        dob: {type: 'date', notNull: true},
        domain_id: {type: 'integer', references: 'domains(id)', onDelete: 'NO ACTION', },
        license_url: {type: 'text'},
        created_at: {type: 'timestamptz', notNull: true, default: 'now()'},
        updated_at: {type: 'timestamptz', },
        verified_at: {type: 'timestamptz', },
        verified_by: {type: 'bigint', notNull: false, references: 'admins(id)', onDelete: 'NO ACTION', }
    })

    pgm.createTrigger('doctors', 'tg_doctors_update', {
        when: 'BEFORE',
        operation: ['UPDATE', 'INSERT'],
        function: 'fn_updated_at',
        functionParams: [],
        level: 'ROW'
    })
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropTrigger('doctors', 'tg_doctors_update')
    pgm.dropTable('doctors')
    pgm.dropType('doctor_status')
}
