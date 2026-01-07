import { UniqueConstraintFail } from "../Error/UnqiueConstraintFail.js";
import type { NewDomain, UpdateDomain } from "../db/schema.js";
import type { DomainRepository, UniqueDomainParams } from "../repository/DomainRepository.js";


export class DomainService {
    constructor(
        private domainRepo: DomainRepository
    ) { }

    async checkDomainExist(data: NewDomain | UpdateDomain) {
        const { name }: UniqueDomainParams = data
        const fields: string[] = []
        const domain = await this.domainRepo.find({ name })
        if (!domain) {
            return
        }

        if (domain.name == data.name) {
            fields.push('name')
        }

        throw new UniqueConstraintFail(fields)
    }
}