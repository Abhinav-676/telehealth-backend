import type { UpdateDoctor } from "../../db/schema.js";
import type { CreateDoctorDto, DoctorDto, UpdateDoctorDto } from "../../dto/doctor.js";
import { createDoctorSchema, updateDoctorSchema } from "../../form/schema/doctor.js";
import { validator } from "../../form/validator.js";
import type { DoctorRepository, UniqueDoctorParams } from "../../repository/DoctorRepository.js";
import { DoctorService } from "../../service/DoctorService.js";
import { handleProcedureError } from "../../utils/handleProcedureError.js";
import bcrypt from 'bcrypt'

export class DoctorProcedure {
    constructor(
        private doctorRepo: DoctorRepository,
        private doctorService: DoctorService,
    ) { }

    public async find({ param }: { param: UniqueDoctorParams }): Promise<DoctorDto | null> {
        try {
            const doctor = await this.doctorRepo.find(param)

            if (!doctor) return null

            return {
                id: doctor.id,
                global_id: doctor.global_id,
                first_name: doctor.first_name,
                middle_name: doctor.middle_name,
                last_name: doctor.last_name,
                dob: doctor.dob,
                email: doctor.email,
                phone: doctor.phone,
                profile_img_url: doctor.profile_img_url,
                domain_id: doctor.domain_id,
                created_at: doctor.created_at,
                updated_at: doctor.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async findAll({
        status
    }: {
        status?: 'waiting' | 'verified' | 'blacklisted'
    }): Promise<DoctorDto[]> {
        try {
            const doctors = await this.doctorRepo.findAll({ status })

            return doctors.map(doctor => ({
                id: doctor.id,
                global_id: doctor.global_id,
                first_name: doctor.first_name,
                middle_name: doctor.middle_name,
                last_name: doctor.last_name,
                dob: doctor.dob,
                email: doctor.email,
                phone: doctor.phone,
                profile_img_url: doctor.profile_img_url,
                domain_id: doctor.domain_id,
                created_at: doctor.created_at,
                updated_at: doctor.updated_at
            }))
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async create({ data }: { data: CreateDoctorDto }): Promise<DoctorDto> {
        try {
            const validatedData = await validator(createDoctorSchema, data)

            const password = await bcrypt.hash(validatedData.password, 10)
            const global_id = DoctorService.createDoctorId()

            const insertableData = { ...validatedData, password, global_id }

            await this.doctorService.checkDoctorExist(insertableData)
            const doctor = await this.doctorRepo.create(insertableData)

            return {
                id: doctor.id,
                global_id: doctor.global_id,
                first_name: doctor.first_name,
                middle_name: doctor.middle_name,
                last_name: doctor.last_name,
                dob: doctor.dob,
                email: doctor.email,
                phone: doctor.phone,
                profile_img_url: doctor.profile_img_url,
                domain_id: doctor.domain_id,
                created_at: doctor.created_at,
                updated_at: doctor.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async update({ data, id }: { data: UpdateDoctorDto, id: string }): Promise<DoctorDto> {
        try {
            const validatedData = await validator(updateDoctorSchema, data)
            await this.doctorService.checkDoctorExist(validatedData)
            const doctor = await this.doctorRepo.update(validatedData, id)

            return {
                id: doctor.id,
                global_id: doctor.global_id,
                first_name: doctor.first_name,
                middle_name: doctor.middle_name,
                last_name: doctor.last_name,
                dob: doctor.dob,
                email: doctor.email,
                phone: doctor.phone,
                profile_img_url: doctor.profile_img_url,
                domain_id: doctor.domain_id,
                created_at: doctor.created_at,
                updated_at: doctor.updated_at
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async blacklistDoctor({ userId }: { userId: string }) {
        try {
            const data: UpdateDoctor = {
                status: 'blacklisted'
            }

            await this.doctorRepo.update(data, userId)
        } catch (err) {
            handleProcedureError(err)
            throw err
        }
    }

    public async removeBlacklistDoctor({ userId }: { userId: string }) {
        try {
            const data: UpdateDoctor = {
                status: 'waiting'
            }

            await this.doctorRepo.update(data, userId)
        } catch (err) {
            handleProcedureError(err)
            throw err
        }
    }
}