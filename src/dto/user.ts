import type { User } from "../db/schema.js";


export type UserDto = Omit<User, 'password' | 'is_blacklisted'>
export type CreateUserDto = Pick<User, 'profile_img_url' | 'username' | 'password' | 'first_name' | 'middle_name' | 'last_name' | 'dob' | 'email' | 'phone' | 'height' | 'weight'>
export type UpdateUserDto = Partial<CreateUserDto>