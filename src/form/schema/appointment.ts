import * as z from 'zod'

export const createAppointmentSchema = z.object({
    doctor_id: z.string(),
    user_id: z.string(),
    appointment_at: z.string(),
    is_attended: z.boolean().nullish()
}).strict()
export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>

export const updateAppointmentSchema = z.object({
    doctor_id: z.string().optional(),
    user_id: z.string().optional(),
    appointment_at: z.string().optional(),
    is_attended: z.boolean().nullish()
}).strict()
export type UpdateAppointInput = z.infer<typeof updateAppointmentSchema>