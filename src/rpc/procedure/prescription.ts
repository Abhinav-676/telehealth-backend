import { PrescriptionRepository } from "../../repository/PrescriptionRepository";
import { CreatePrescriptionDto } from "../../dto/prescription";
import { handleProcedureError } from "../../utils/handleProcedureError";
import jwt from 'jsonwebtoken'
import { validator } from "../../form/validator";
import { createPrescriptionSchema } from "../../form/schema/prescription";
import { NotFoundError } from "../../Error/NotFoundError";
import { SecretRepository } from "../../repository/SecretRepository";
import { TokenVerificationFailure } from "../../Error/TokenVerificationFailure";

export class PrescriptionProcedure {
    constructor(
        private prescriptionRepo: PrescriptionRepository,
        private secretsRepo: SecretRepository
    ) {}

    async create({data}: {data: CreatePrescriptionDto}) {
        try {
            const {user_id, doctor_id, content} = data

            const secret = await this.secretsRepo.find(doctor_id)
            if (!secret) {
                throw new NotFoundError()
            }

            const token = jwt.sign({user_id, doctor_id, content}, secret.sign_key)

            const d = {user_id, doctor_id, content, token}

            const validatedData = await validator(createPrescriptionSchema, d)

            return await this.prescriptionRepo.create(validatedData)

        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    async validate({prescriptionId}: {prescriptionId: string}) {
        try {
            const prescription = await this.prescriptionRepo.find(prescriptionId)
            if (!prescription) {
                throw new NotFoundError()
            }
            const doctor_key = await this.secretsRepo.find(prescription.doctor_id)
            if (!doctor_key) {
                throw new TokenVerificationFailure()
            }
            try {
                jwt.verify(prescription.token, doctor_key.sign_key)
            } catch (err) {
                throw new Error("Failed to verify Prescription")
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }
}