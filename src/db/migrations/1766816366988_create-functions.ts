import { MigrationBuilder } from 'node-pg-migrate';

export const shorthands: any | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
    pgm.createFunction('fn_updated_at', [], {
        returns: 'trigger',
        language: 'plpgsql'
    },
        `
          BEGIN
            NEW.updated_at = now();
            RETURN NEW;
          END;  
        `
    )
}

export async function down(pgm: MigrationBuilder): Promise<void> {
    pgm.dropFunction('fn_updated_at', [])
}
