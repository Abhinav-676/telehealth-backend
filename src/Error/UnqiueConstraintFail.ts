

export class UniqueConstraintFail extends Error {
    public fields: string[]
    public name: string
    constructor(fields: string[]) {
        super()
        this.fields = fields
        this.name = 'Unique Constraint Fail'
    }
}