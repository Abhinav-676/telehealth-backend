import express, { type Request, type Response } from 'express'
import config from 'config'
import { JSONRPCServer } from 'json-rpc-2.0'
import { bootstrap } from './bootstrap/bootstrap.js'
import { mapUserProcedures } from './rpc/map/user.js'
import { mapDomainProcedures } from './rpc/map/domain.js'
import { mapAdminProcedures } from './rpc/map/admin.js'
import { mapDoctorProcedures } from './rpc/map/doctor.js'
import { Unauthorised } from './Error/Unauthorised.js'

bootstrap().then(({ db, SALT, token }) => {

    const port = config.get('server.port')

    const server = new JSONRPCServer();
    const app = express()

    app.use(express.json())

    mapUserProcedures(server, { db, salt: SALT })
    mapDomainProcedures(server, { db, salt: SALT })
    mapAdminProcedures(server, { db, salt: SALT })
    mapDoctorProcedures(server, { db, salt: SALT })

    app.post('/rpc', (req: Request, res: Response) => {
        const jsonRPCRequest = req.body
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            throw new Unauthorised()
        }
        const auth = authHeader.replace(/^Bearer\s+/, '')
        if (auth.trim() !== token?.trim()) {
            throw new Unauthorised()
        }
        
        server.receive(jsonRPCRequest).then((jsonRPCResponse) => {
            if (jsonRPCResponse) {
                res.json(jsonRPCResponse)
            } else {
                res.sendStatus(204)
            }
        })
    })

    app.listen(port, () => {
        console.log(`Listening at port ${port}`)
    })
})