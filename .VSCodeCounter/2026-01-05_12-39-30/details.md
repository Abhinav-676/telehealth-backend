# Details

Date : 2026-01-05 12:39:30

Directory /home/abhinav/telehealth-backend

Total : 62 files,  7759 codes, 20 comments, 752 blanks, all 8531 lines

[Summary](results.md) / Details / [Diff Summary](diff.md) / [Diff Details](diff-details.md)

## Files
| filename | language | code | comment | blank | total |
| :--- | :--- | ---: | ---: | ---: | ---: |
| [README.md](/README.md) | Markdown | 10 | 0 | 6 | 16 |
| [bun.lock](/bun.lock) | JSON with Comments | 444 | 0 | 404 | 848 |
| [config/default.json](/config/default.json) | JSON | 5 | 0 | 0 | 5 |
| [docker-compose.yaml](/docker-compose.yaml) | YAML | 18 | 0 | 2 | 20 |
| [docs/procedures.md](/docs/procedures.md) | Markdown | 114 | 0 | 39 | 153 |
| [jsr.json](/jsr.json) | JSON | 6 | 0 | 0 | 6 |
| [migrate.config.json](/migrate.config.json) | JSON | 13 | 0 | 0 | 13 |
| [mod.ts](/mod.ts) | TypeScript | 4 | 0 | 0 | 4 |
| [package-lock.json](/package-lock.json) | JSON | 5,358 | 0 | 1 | 5,359 |
| [package.json](/package.json) | JSON | 51 | 0 | 0 | 51 |
| [src/Error/PGError.ts](/src/Error/PGError.ts) | TypeScript | 9 | 0 | 2 | 11 |
| [src/Error/Unauthorised.ts](/src/Error/Unauthorised.ts) | TypeScript | 6 | 0 | 2 | 8 |
| [src/Error/UnqiueConstraintFail.ts](/src/Error/UnqiueConstraintFail.ts) | TypeScript | 9 | 0 | 2 | 11 |
| [src/Error/ValidationError.ts](/src/Error/ValidationError.ts) | TypeScript | 9 | 0 | 1 | 10 |
| [src/bootstrap/bootstrap.ts](/src/bootstrap/bootstrap.ts) | TypeScript | 20 | 0 | 4 | 24 |
| [src/db/db.d.ts](/src/db/db.d.ts) | TypeScript | 90 | 4 | 14 | 108 |
| [src/db/migrations/1766807113101\_change-timezone.ts](/src/db/migrations/1766807113101_change-timezone.ts) | TypeScript | 8 | 0 | 4 | 12 |
| [src/db/migrations/1766816366988\_create-functions.ts](/src/db/migrations/1766816366988_create-functions.ts) | TypeScript | 18 | 0 | 4 | 22 |
| [src/db/migrations/1766829006629\_create-users-table.ts](/src/db/migrations/1766829006629_create-users-table.ts) | TypeScript | 32 | 0 | 5 | 37 |
| [src/db/migrations/1766858329025\_create-medical-reports-table.ts](/src/db/migrations/1766858329025_create-medical-reports-table.ts) | TypeScript | 23 | 0 | 5 | 28 |
| [src/db/migrations/1766858405462\_create-admins-table.ts](/src/db/migrations/1766858405462_create-admins-table.ts) | TypeScript | 27 | 0 | 5 | 32 |
| [src/db/migrations/1766858637231\_create-domains-table.ts](/src/db/migrations/1766858637231_create-domains-table.ts) | TypeScript | 11 | 0 | 4 | 15 |
| [src/db/migrations/1766858874633\_create-doctors-table.ts](/src/db/migrations/1766858874633_create-doctors-table.ts) | TypeScript | 36 | 0 | 6 | 42 |
| [src/db/migrations/1767594376950\_create-appointments-table.ts](/src/db/migrations/1767594376950_create-appointments-table.ts) | TypeScript | 24 | 0 | 5 | 29 |
| [src/db/schema.ts](/src/db/schema.ts) | TypeScript | 31 | 0 | 8 | 39 |
| [src/dto/admin.ts](/src/dto/admin.ts) | TypeScript | 4 | 0 | 2 | 6 |
| [src/dto/appointment.ts](/src/dto/appointment.ts) | TypeScript | 4 | 0 | 3 | 7 |
| [src/dto/doctor.ts](/src/dto/doctor.ts) | TypeScript | 4 | 0 | 2 | 6 |
| [src/dto/domain.ts](/src/dto/domain.ts) | TypeScript | 4 | 0 | 2 | 6 |
| [src/dto/medicalReport.ts](/src/dto/medicalReport.ts) | TypeScript | 4 | 0 | 2 | 6 |
| [src/dto/user.ts](/src/dto/user.ts) | TypeScript | 4 | 0 | 2 | 6 |
| [src/form/schema/admin.ts](/src/form/schema/admin.ts) | TypeScript | 19 | 0 | 2 | 21 |
| [src/form/schema/appointment.ts](/src/form/schema/appointment.ts) | TypeScript | 15 | 0 | 2 | 17 |
| [src/form/schema/doctor.ts](/src/form/schema/doctor.ts) | TypeScript | 30 | 0 | 3 | 33 |
| [src/form/schema/domain.ts](/src/form/schema/domain.ts) | TypeScript | 10 | 0 | 2 | 12 |
| [src/form/schema/medicalReport.ts](/src/form/schema/medicalReport.ts) | TypeScript | 14 | 0 | 3 | 17 |
| [src/form/schema/user.ts](/src/form/schema/user.ts) | TypeScript | 32 | 0 | 3 | 35 |
| [src/form/validator.ts](/src/form/validator.ts) | TypeScript | 17 | 0 | 4 | 21 |
| [src/repository/AdminRepository.ts](/src/repository/AdminRepository.ts) | TypeScript | 75 | 0 | 13 | 88 |
| [src/repository/AppointmentRepository.ts](/src/repository/AppointmentRepository.ts) | TypeScript | 56 | 0 | 11 | 67 |
| [src/repository/DoctorRepository.ts](/src/repository/DoctorRepository.ts) | TypeScript | 89 | 0 | 13 | 102 |
| [src/repository/DomainRepository.ts](/src/repository/DomainRepository.ts) | TypeScript | 70 | 0 | 14 | 84 |
| [src/repository/UserRepository.ts](/src/repository/UserRepository.ts) | TypeScript | 137 | 0 | 19 | 156 |
| [src/rpc/map/admin.ts](/src/rpc/map/admin.ts) | TypeScript | 18 | 0 | 3 | 21 |
| [src/rpc/map/doctor.ts](/src/rpc/map/doctor.ts) | TypeScript | 20 | 0 | 3 | 23 |
| [src/rpc/map/domain.ts](/src/rpc/map/domain.ts) | TypeScript | 17 | 0 | 3 | 20 |
| [src/rpc/map/user.ts](/src/rpc/map/user.ts) | TypeScript | 25 | 0 | 3 | 28 |
| [src/rpc/procedure/admin.ts](/src/rpc/procedure/admin.ts) | TypeScript | 92 | 0 | 13 | 105 |
| [src/rpc/procedure/appointment.ts](/src/rpc/procedure/appointment.ts) | TypeScript | 40 | 0 | 8 | 48 |
| [src/rpc/procedure/doctor.ts](/src/rpc/procedure/doctor.ts) | TypeScript | 132 | 0 | 17 | 149 |
| [src/rpc/procedure/domain.ts](/src/rpc/procedure/domain.ts) | TypeScript | 49 | 0 | 8 | 57 |
| [src/rpc/procedure/user.ts](/src/rpc/procedure/user.ts) | TypeScript | 189 | 0 | 23 | 212 |
| [src/server.ts](/src/server.ts) | TypeScript | 40 | 0 | 8 | 48 |
| [src/service/AdminService.ts](/src/service/AdminService.ts) | TypeScript | 23 | 0 | 7 | 30 |
| [src/service/DoctorService.ts](/src/service/DoctorService.ts) | TypeScript | 30 | 0 | 10 | 40 |
| [src/service/DomainService.ts](/src/service/DomainService.ts) | TypeScript | 20 | 0 | 5 | 25 |
| [src/service/UserService.ts](/src/service/UserService.ts) | TypeScript | 26 | 0 | 6 | 32 |
| [src/types/express.d.ts](/src/types/express.d.ts) | TypeScript | 10 | 0 | 1 | 11 |
| [src/utils/handlePgError.ts](/src/utils/handlePgError.ts) | TypeScript | 6 | 0 | 2 | 8 |
| [src/utils/handleProcedureError.ts](/src/utils/handleProcedureError.ts) | TypeScript | 24 | 0 | 6 | 30 |
| [tsconfig.json](/tsconfig.json) | JSON with Comments | 25 | 16 | 0 | 41 |
| [vitest.config.ts](/vitest.config.ts) | TypeScript | 9 | 0 | 1 | 10 |

[Summary](results.md) / Details / [Diff Summary](diff.md) / [Diff Details](diff-details.md)