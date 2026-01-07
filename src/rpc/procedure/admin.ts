import type { AdminDto, CreateAdminDto, UpdateAdminDto } from "../../dto/admin.js";
import { createAdminSchema, updateAdminSchema } from "../../form/schema/admin.js";
import { validator } from "../../form/validator.js";
import type { AdminRepository, UniqueAdminParams } from "../../repository/AdminRepository.js";
import type { AdminService } from "../../service/AdminService.js";
import { handleProcedureError } from "../../utils/handleProcedureError.js";
import bcrypt from 'bcrypt'


export class AdminProcedure {
    constructor(
        private adminRep: AdminRepository,
        private adminService: AdminService
    ) { }

    public async find({ param }: { param: UniqueAdminParams }): Promise<AdminDto | null> {
        try {
            const admin = await this.adminRep.find(param)

            if (!admin) return null

            return {
                id: admin.id,
                employee_id: admin.employee_id,
                first_name: admin.first_name,
                middle_name: admin.middle_name,
                last_name: admin.last_name,
                email: admin.email,
                profile_img_url: admin.profile_img_url,
                created_at: admin.created_at,
                updated_at: admin.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async findAll(): Promise<AdminDto[]> {
        try {
            const admins = await this.adminRep.findAll()

            return admins.map(admin => ({
                id: admin.id,
                employee_id: admin.employee_id,
                first_name: admin.first_name,
                middle_name: admin.middle_name,
                last_name: admin.last_name,
                email: admin.email,
                profile_img_url: admin.profile_img_url,
                created_at: admin.created_at,
                updated_at: admin.updated_at
            }))
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async create({ data }: { data: CreateAdminDto }): Promise<AdminDto> {
        try {
            const validatedData = await validator(createAdminSchema, data)

            const password = await bcrypt.hash(validatedData.password, 10)
            const insertableData = { ...validatedData, password }

            await this.adminService.checkAdminExist(insertableData)
            const admin = await this.adminRep.create(insertableData)

            return {
                id: admin.id,
                employee_id: admin.employee_id,
                first_name: admin.first_name,
                middle_name: admin.middle_name,
                last_name: admin.last_name,
                email: admin.email,
                profile_img_url: admin.profile_img_url,
                created_at: admin.created_at,
                updated_at: admin.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async update({ data, id }: { data: UpdateAdminDto, id: string }): Promise<AdminDto> {
        try {
            const validatedData = await validator(updateAdminSchema, data)
            await this.adminService.checkAdminExist(validatedData)
            const admin = await this.adminRep.update(validatedData, id)

            return {
                id: admin.id,
                employee_id: admin.employee_id,
                first_name: admin.first_name,
                middle_name: admin.middle_name,
                last_name: admin.last_name,
                email: admin.email,
                profile_img_url: admin.profile_img_url,
                created_at: admin.created_at,
                updated_at: admin.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }
}