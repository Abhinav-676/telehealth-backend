import { UniqueConstraintFail } from "../Error/UnqiueConstraintFail.js";
import type { NewAdmin, UpdateAdmin } from "../db/schema.js";
import type { AdminRepository, UniqueAdminParams } from "../repository/AdminRepository.js";


export class AdminService {
    constructor(
        private adminRep: AdminRepository
    ) { }

    public async checkAdminExist(data: NewAdmin | UpdateAdmin) {
        const { employeeId, email }: UniqueAdminParams = data
        const fields: string[] = []

        const admin = await this.adminRep.find({ employeeId, email })
        if (!admin) {
            return
        }

        if ('employee_id' in data && admin.employee_id === data.employee_id) {
            fields.push('employee_id')
        }

        if (admin.email === data.email) {
            fields.push('email')
        }

        throw new UniqueConstraintFail(fields)
    }
}