import type { Appointment } from "../db/schema.js";


export type AppointmentDto = Appointment

export type CreateAppointmentDto = Pick<Appointment, 'user_id' | 'doctor_id' | 'appointment_at'>
export type UpdateAppointmentDto = Pick<Appointment, 'appointment_at'>