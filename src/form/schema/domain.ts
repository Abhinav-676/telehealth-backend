import * as z from 'zod'
import type { NewDomain, UpdateDomain } from '../../db/schema.js'

export const createDomainSchema = z.object({
    name: z.string()
}).strict()
export type CreateDomainSchema = z.infer<typeof createDomainSchema>

export const updateDomainSchema = z.object({
    name: z.string().optional()
}).strict()
export type UpdateDomainSchema = z.infer<typeof updateDomainSchema>