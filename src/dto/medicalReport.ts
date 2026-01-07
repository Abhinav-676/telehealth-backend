import type { MedicalReport } from "../db/schema.js";


export type MedicalReportDto = Omit<MedicalReport, 'user_id'>
export type CreateMedicalReportDto = Pick<MedicalReport, 'file_url' | 'title' | 'user_id'>
export type UpdateMedicalReportDto = Partial<CreateMedicalReportDto>