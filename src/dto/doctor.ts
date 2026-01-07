import type { Doctor } from "../db/schema.js";


export type DoctorDto = Omit<Doctor, 'password' | 'verified_at' | 'verified_by' | 'status' | 'license_url'>
export type CreateDoctorDto = Pick<Doctor, 'password' | 'profile_img_url' | 'first_name' | 'middle_name' | 'last_name' | 'dob' | 'email' | 'phone'>
export type UpdateDoctorDto = Partial<CreateDoctorDto>