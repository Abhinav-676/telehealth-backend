import * as z from 'zod';
import type { NewDoctor, UpdateDoctor } from '../../db/schema.js'

export const createDoctorSchema = z.object({
    global_id: z.string(),
    password: z.string(),
    profile_img_url: z.url().nullish(),
    first_name: z.string(),
    middle_name: z.string().nullish(),
    last_name: z.string(),
    dob: z.string(),
    email: z.email(),
    phone: z.string().length(10),
    verified_at: z.string().nullish(),
    verified_by: z.string().nullish()
}).strict()
export type CreateDoctorSchema = z.infer<typeof createDoctorSchema>


export const updateDoctorSchema = z.object({
    global_id: z.string().optional(),
    password: z.string().optional(),
    profile_img_url: z.url().nullish(),
    first_name: z.string().optional(),
    middle_name: z.string().nullish(),
    last_name: z.string().optional(),
    dob: z.string().optional(),
    email: z.email().optional(),
    phone: z.string().length(10).optional(),
    verified_at: z.string().nullish(),
    verified_by: z.string().nullish()
}).strict()
export type UpdateDoctorSchema = z.infer<typeof updateDoctorSchema>