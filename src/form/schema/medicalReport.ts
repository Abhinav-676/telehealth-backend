import * as z from 'zod'
import type { NewMedicalReport, UpdateMedicalReport } from '../../db/schema.js'


export const createMedicalReportSchema = z.object({
    file_url: z.url(),
    title: z.string(),
    user_id: z.string()
}).strict()
export type CreateMedicalReportSchema = z.infer<typeof createMedicalReportSchema>

export const updateMedicalReportSchema = z.object({
    file_url: z.url().optional(),
    name: z.string().optional(),
    user_id: z.string().optional()
}).strict()
export type UpdateMedicalReportSchema = z.infer<typeof updateMedicalReportSchema>