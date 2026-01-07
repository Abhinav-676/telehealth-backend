import type { NewMedicalReport, NewUser, UpdateMedicalReport, UpdateUser } from "../../db/schema.js";
import { createMedicalReportSchema, updateMedicalReportSchema } from "../../form/schema/medicalReport.js";
import { createUserSchema, updateUserSchema } from "../../form/schema/user.js";
import type { UniqueUserParams, UserRepository } from "../../repository/UserRepository.js";
import { handleProcedureError } from "../../utils/handleProcedureError.js";
import { UserService } from "../../service/UserService.js";
import { validator } from "../../form/validator.js";
import bcrypt from 'bcrypt'
import type { CreateUserDto, UpdateUserDto, UserDto } from "../../dto/user.js";
import type { CreateMedicalReportDto, MedicalReportDto } from "../../dto/medicalReport.js";

export class UserProcedure {
    constructor(
        private userRepo: UserRepository,
        private userService: UserService
    ) { }

    async find({ param }: { param: UniqueUserParams }): Promise<UserDto | null> {
        try {
            const user = await this.userRepo.find(param)
            if (!user) return null

            return {
                id: user.id,
                profile_img_url: user.profile_img_url,
                username: user.username,
                first_name: user.first_name,
                middle_name: user.middle_name,
                last_name: user.last_name,
                dob: user.dob,
                email: user.email,
                phone: user.phone,
                height: user.height,
                weight: user.weight,
                created_at: user.created_at,
                updated_at: user.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async findAll({ isBlackListed }: { isBlackListed: boolean }): Promise<UserDto[]> {
        try {
            const users = await this.userRepo.findAll({ isBlackListed })
            return users.map(user => ({
                id: user.id,
                profile_img_url: user.profile_img_url,
                username: user.username,
                first_name: user.first_name,
                middle_name: user.middle_name,
                last_name: user.last_name,
                dob: user.dob,
                email: user.email,
                phone: user.phone,
                height: user.height,
                weight: user.weight,
                created_at: user.created_at,
                updated_at: user.updated_at
            }))
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async create({ data }: { data: CreateUserDto }): Promise<UserDto> {
        try {
            const validatedData = await validator(createUserSchema, data)

            const password = await bcrypt.hash(validatedData.password, 10)
            const insertableData: NewUser = { ...validatedData, password }

            await this.userService.checkUserExist(insertableData)

            const user = await this.userRepo.create(insertableData)

            return {
                id: user.id,
                profile_img_url: user.profile_img_url,
                username: user.username,
                first_name: user.first_name,
                middle_name: user.middle_name,
                last_name: user.last_name,
                dob: user.dob,
                email: user.email,
                phone: user.phone,
                height: user.height,
                weight: user.weight,
                created_at: user.created_at,
                updated_at: user.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async update({ data, id }: { data: UpdateUserDto, id: string }): Promise<UserDto> {
        try {
            const validatedData: UpdateUser = await validator(updateUserSchema, data)
            await this.userService.checkUserExist(validatedData)
            const user = await this.userRepo.update(validatedData, id)

            return {
                id: user.id,
                profile_img_url: user.profile_img_url,
                username: user.username,
                first_name: user.first_name,
                middle_name: user.middle_name,
                last_name: user.last_name,
                dob: user.dob,
                email: user.email,
                phone: user.phone,
                height: user.height,
                weight: user.weight,
                created_at: user.created_at,
                updated_at: user.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async validatePassword({userId, password}: {userId: string, password: string}) {
        const user = await this.userRepo.find({id: userId})
        if (!user) {
            return false
        }
        return await bcrypt.compare(password, user.password)
    }

    async addMedicalReport({ data }: { data: CreateMedicalReportDto }): Promise<MedicalReportDto> {
        try {
            const validatedData: NewMedicalReport = await validator(createMedicalReportSchema, data)
            const medicalReport = await this.userRepo.addMedicalReport(validatedData)

            return {
                id: medicalReport.id,
                title: medicalReport.title,
                file_url: medicalReport.file_url,
                created_at: medicalReport.created_at,
                updated_at: medicalReport.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async getMedicalReports({ userId }: { userId: string }): Promise<MedicalReportDto[]> {
        try {
            const medicalReports = await this.userRepo.getMedicalReports(userId)

            return medicalReports.map(medicalReport => ({
                id: medicalReport.id,
                title: medicalReport.title,
                file_url: medicalReport.file_url,
                created_at: medicalReport.created_at,
                updated_at: medicalReport.updated_at
            }))
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async updateMedicalReport({ data, id }: { data: UpdateMedicalReport, id: string }): Promise<MedicalReportDto> {
        try {
            const validatedData: UpdateMedicalReport = await validator(updateMedicalReportSchema, data)
            const medicalReport = await this.userRepo.updateMedicalReport(validatedData, id)

            return {
                id: medicalReport.id,
                title: medicalReport.title,
                file_url: medicalReport.file_url,
                created_at: medicalReport.created_at,
                updated_at: medicalReport.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async deleteMedicalReport({ id }: { id: string }) {
        try {
            await this.userRepo.deleteMedicalReport(id)
        } catch (err) {
            handleProcedureError(err)
        }
    }

    async blacklistUser({ userId }: { userId: string }) {
        try {
            const data: UpdateUser = {
                is_blacklisted: true
            }

            await this.userRepo.update(data, userId)
        } catch (err) {
            handleProcedureError(err)
        }
    }

    async removeBlacklistUser({ userId }: { userId: string }) {
        try {
            const data: UpdateUser = {
                is_blacklisted: false
            }

            await this.userRepo.update(data, userId)
        } catch (err) {
            handleProcedureError(err)
        }
    }
}