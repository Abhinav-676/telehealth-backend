import type { CreateDomainDto, DomainDto, UpdateDomainDto } from "../../dto/domain.js"
import { createDomainSchema, updateDomainSchema } from "../../form/schema/domain.js"
import { validator } from "../../form/validator.js"
import type { DomainRepository } from "../../repository/DomainRepository.js"
import type { DomainService } from "../../service/DomainService.js"
import { handleProcedureError } from "../../utils/handleProcedureError.js"


export class DomainProcedure {
    constructor(
        private domainRepo: DomainRepository,
        private domainService: DomainService
    ) { }

    public async findAll(): Promise<DomainDto[]> {
        try {
            const domains = await this.domainRepo.findAll()

            return domains.map(domain => ({
                id: domain.id,
                name: domain.name
            }))
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async create({ data }: { data: CreateDomainDto }): Promise<DomainDto> {
        try {
            const validatedData = await validator(createDomainSchema, data)
            await this.domainService.checkDomainExist(validatedData)
            const domain = await this.domainRepo.create(validatedData)

            return {
                id: domain.id,
                name: domain.name
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }

    public async update({ data, id }: { data: UpdateDomainDto, id: number }): Promise<DomainDto> {
        try {
            const validatedData = await validator(updateDomainSchema, data)
            await this.domainService.checkDomainExist(validatedData)
            const domain = await this.domainRepo.update(validatedData, id)

            return {
                id: domain.id,
                name: domain.name
            }
        } catch (err) {
            throw handleProcedureError(err)
        }
    }
}