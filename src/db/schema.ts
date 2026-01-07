import type {
  Insertable,
  Selectable,
  Updateable,
} from 'kysely'

import type { Users, MedicalReports, Admins, Doctors, DB, Domains, Appointments, Prescriptions, Secrets } from './db.js'

export type Database = DB

export type UserTable = Users
export type User = Selectable<UserTable>
export type NewUser = Insertable<UserTable>
export type UpdateUser = Updateable<UserTable>

export type MedicalReportTable = MedicalReports
export type MedicalReport = Selectable<MedicalReportTable>
export type NewMedicalReport = Insertable<MedicalReportTable>
export type UpdateMedicalReport = Updateable<MedicalReportTable>

export type AdminTable = Admins
export type Admin = Selectable<AdminTable>
export type NewAdmin = Insertable<AdminTable>
export type UpdateAdmin = Updateable<AdminTable>

export type DomainTable = Domains
export type Domain = Selectable<DomainTable>
export type NewDomain = Insertable<DomainTable>
export type UpdateDomain = Updateable<DomainTable>

export type DoctorTable = Doctors
export type Doctor = Selectable<DoctorTable>
export type NewDoctor = Insertable<DoctorTable>
export type UpdateDoctor = Updateable<DoctorTable>

export type AppointmentTable = Appointments
export type Appointment = Selectable<AppointmentTable>
export type NewAppointment = Insertable<AppointmentTable>
export type UpdateAppointment = Updateable<AppointmentTable>

export type PrescriptionTable = Prescriptions
export type Prescription = Selectable<PrescriptionTable>
export type NewPrescription = Insertable<PrescriptionTable>
export type UpdatePrescription = Updateable<PrescriptionTable>

export type SecretsTable = Secrets
export type Secret = Selectable<SecretsTable>
export type NewSecret = Insertable<SecretsTable>
export type UpdateSecret = Updateable<SecretsTable>