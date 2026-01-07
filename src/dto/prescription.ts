import type { Prescription } from "../db/schema.js";


export type PrescriptionDto = Prescription
export type CreatePrescriptionDto = Pick<Prescription, 'user_id' | 'doctor_id' | 'content'>