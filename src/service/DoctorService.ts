
import { DoctorRepository, type UniqueDoctorParams } from "../repository/DoctorRepository.js";
import { UniqueConstraintFail } from "../Error/UnqiueConstraintFail.js";
import { init } from "@paralleldrive/cuid2";
import type { NewDoctor, UpdateDoctor } from "../db/schema.js";


export class DoctorService {
    constructor(
        private readonly doctorRepo: DoctorRepository,
    ) { }

    public async checkDoctorExist(data: NewDoctor | UpdateDoctor) {
        const { email, phone }: UniqueDoctorParams = data
        const fields: string[] = []

        const doctor = await this.doctorRepo.find({ email, phone })
        if (!doctor) {
            return
        }

        if (doctor.phone === phone) {
            fields.push('phone')
        }

        if (doctor.email === email) {
            fields.push('email')
        }

        throw new UniqueConstraintFail(fields)
    }

    public static createDoctorId() {
        const generator = init({
            length: 10
        })

        return "DOC" + generator().toUpperCase()
    }
}