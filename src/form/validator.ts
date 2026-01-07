import * as z from "zod"
import { ZodType } from "zod"
import { ValidationError } from "../Error/ValidationError.js";

export async function validator<T>(schema: ZodType<T>, data: any): Promise<T> {
    let errors = new Map<string, string>()
    
    try {
        return schema.parse(data);
    } catch (err) {
        if (err instanceof z.ZodError) {
            err.issues.forEach((e) => {
                errors.set(e.path.join(), e.message)
            })

            throw new ValidationError(Object.fromEntries(errors))
        }

        throw err;
    }
}