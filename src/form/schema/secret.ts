import z from "zod";


export const createSecretSchema = z.object({
    doctor_id: z.string(),
    sign_key: z.string()
}).strict()
export type CreateSecretInput = z.infer<typeof createSecretSchema>