import * as z from 'zod'

export const createAdminSchema = z.object({
    employee_id: z.string(),
    password: z.string(),
    first_name: z.string(),
    middle_name: z.string().nullish(),
    last_name: z.string(),
    email: z.email()
}).strict()
export type CreateAdminSchema = z.infer<typeof createAdminSchema>

export const updateAdminSchema = z.object({
    employee_id: z.string().optional(),
    password: z.string().optional(),
    first_name: z.string().optional(),
    middle_name: z.string().nullish(),
    last_name: z.string().optional(),
    email: z.email().optional()
}).strict()
export type UpdateAdminSchema = z.infer<typeof updateAdminSchema>