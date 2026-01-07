

export class PGError extends Error {
    public code: number
    public name: string
    constructor(code: string | number, message: string) {
        super(message)
        this.code = Number(code)
        this.name = 'PG Error'
    }
}