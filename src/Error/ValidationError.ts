
export class ValidationError extends Error {
    public errors: any = {}
    public name: string
    constructor(errors: any) {
        super()
        this.errors = errors
        this.name = 'Validation Error'
    }
}