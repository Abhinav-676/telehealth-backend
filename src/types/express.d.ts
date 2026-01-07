import 'express'

declare global {
    namespace Express {
        interface Request {
            auth: {
                token?: string
            }
        }   
    }
}