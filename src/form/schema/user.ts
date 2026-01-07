import * as z from 'zod'
import type { NewUser, UpdateUser } from '../../db/schema.js'


export const createUserSchema = z.object({
    profile_img_url: z.url().nullish(),
    username: z.string(),
    password: z.string(),
    first_name: z.string(),
    middle_name: z.string().nullish(),
    last_name: z.string(),
    dob: z.string(),
    email: z.email(),
    phone: z.string().length(10),
    height: z.number().nullish(),
    weight: z.number().nullish(),
    is_blacklisted: z.boolean().optional()
}).strict()
export type CreateUserSchema = z.infer<typeof createUserSchema>

export const updateUserSchema = z.object({
    profile_img_url: z.url().nullish(),
    username: z.string(),
    password: z.string(),
    first_name: z.string(),
    middle_name: z.string().nullish(),
    last_name: z.string(),
    dob: z.string(),
    email: z.email(),
    phone: z.string().length(10),
    height: z.number().nullish(),
    weight: z.number().nullish(),
    is_blacklisted: z.boolean().optional()
}).strict()
export type UpdateUserSchema = z.infer<typeof updateUserSchema>