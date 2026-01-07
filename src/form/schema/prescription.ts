import z from "zod";

export const createPrescriptionSchema = z.object({
    doctor_id: z.string(),
    user_id: z.string(),
    content: z.string(),
    token: z.string()
}).strict()
export type CreatePrescriptioninput = z.infer<typeof createPrescriptionSchema>