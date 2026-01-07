import type { Admin } from "../db/schema.js";


export type AdminDto = Omit<Admin, 'password'>
export type CreateAdminDto = Pick<Admin, 'employee_id' | 'password' | 'first_name' | 'middle_name' | 'last_name' | 'email'>
export type UpdateAdminDto = Partial<CreateAdminDto>