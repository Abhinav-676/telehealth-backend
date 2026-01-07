import type { Domain } from "../db/schema.js";


export type DomainDto = Domain
export type CreateDomainDto = Pick<Domain, 'name'>
export type UpdateDomainDto = Partial<CreateDomainDto>