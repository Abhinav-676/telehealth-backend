import { PGError } from "../Error/PGError.js";


export function handlePgError(err: unknown) {
    if (err instanceof Error && 'code' in err) {
        throw new PGError(err.code as string, err.message)
    }
}