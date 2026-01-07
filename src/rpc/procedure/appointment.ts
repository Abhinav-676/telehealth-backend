import { AppointmentRepository } from "../../repository/AppointmentRepository";
import {CreateAppointmentDto, UpdateAppointmentDto} from '../../dto/appointment'
import { handleProcedureError } from "../../utils/handleProcedureError";
import { validator } from "../../form/validator";
import { createAppointmentSchema, updateAppointmentSchema } from "../../form/schema/appointment";

export class AppointmentProcedure {
    constructor(
        private appointmentrepo: AppointmentRepository
    ) {}

    async find({id}: {id: string}) {
        try {
            return await this.appointmentrepo.find({id: id})
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async findAll({userId}: {userId: string}) {
        try {
            return await this.appointmentrepo.findAll(userId)
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async create({data}: {data: CreateAppointmentDto}) {
        try {   
            const validatedData = await validator(createAppointmentSchema, data)

            return await this.appointmentrepo.create(validatedData)

        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async update({data, appointmentId}: {data: UpdateAppointmentDto, appointmentId: string}) {
        try {
            const validatedData = await validator(updateAppointmentSchema, data)

            return await this.appointmentrepo.update(validatedData, appointmentId)
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async markAttended({appointmentId}: {appointmentId: string}) {
        try {
            return await this.appointmentrepo.update({is_attended: true}, appointmentId)
        } catch (err) {
            throw handleProcedureError(err)
        }
    }
}