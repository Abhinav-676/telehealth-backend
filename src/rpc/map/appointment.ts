import { JSONRPCServer } from "json-rpc-2.0";
import { Database } from "../../db/schema";
import { Kysely } from "kysely";
import { AppointmentRepository } from "../../repository/AppointmentRepository";
import { AppointmentProcedure } from "../procedure/appointment";


export function mapAppointmentProcedures(server: JSONRPCServer, dependencies: {
    db: Kysely<Database>,
    salt: number
}) {
    const appointmentrepo = new AppointmentRepository(dependencies.db)
    const appointmentProcedure = new AppointmentProcedure(appointmentrepo)

    server.addMethod('findAppointment', (params) => appointmentProcedure.find(params))
    server.addMethod('findAllAppointments', (params) => appointmentProcedure.findAll(params))
    server.addMethod('createAppointment', (params) => appointmentProcedure.create(params))
    server.addMethod('updateAppointment', (params) => appointmentProcedure.update(params))
    server.addMethod('markAsAttended', (params) => appointmentProcedure.markAttended(params))
}
