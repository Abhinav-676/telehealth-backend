# Details

Date : 2026-01-01 15:58:40

Directory /home/abhinav/telehealth-backend

Total : 48 files,  6981 codes, 20 comments, 648 blanks, all 7649 lines

[Summary](results.md) / Details / [Diff Summary](diff.md) / [Diff Details](diff-details.md)

## Files
| filename | language | code | comment | blank | total |
| :--- | :--- | ---: | ---: | ---: | ---: |
| [README.md](/README.md) | Markdown | 10 | 0 | 6 | 16 |
| [bun.lock](/bun.lock) | JSON with Comments | 444 | 0 | 404 | 848 |
| [config/default.json](/config/default.json) | JSON | 5 | 0 | 0 | 5 |
| [docker-compose.yaml](/docker-compose.yaml) | YAML | 18 | 0 | 2 | 20 |
| [migrate.config.json](/migrate.config.json) | JSON | 13 | 0 | 0 | 13 |
| [mod.js](/mod.js) | JavaScript | 1 | 0 | 0 | 1 |
| [package-lock.json](/package-lock.json) | JSON | 5,206 | 0 | 1 | 5,207 |
| [package.json](/package.json) | JSON | 47 | 0 | 1 | 48 |
| [src/Error/PGError.ts](/src/Error/PGError.ts) | TypeScript | 7 | 0 | 2 | 9 |
| [src/Error/UnqiueConstraintFail.ts](/src/Error/UnqiueConstraintFail.ts) | TypeScript | 7 | 0 | 2 | 9 |
| [src/Error/ValidationError.ts](/src/Error/ValidationError.ts) | TypeScript | 7 | 0 | 2 | 9 |
| [src/bootstrap/bootstrap.ts](/src/bootstrap/bootstrap.ts) | TypeScript | 23 | 0 | 5 | 28 |
| [src/bootstrap/bootstrapRepositoryTest.ts](/src/bootstrap/bootstrapRepositoryTest.ts) | TypeScript | 18 | 0 | 4 | 22 |
| [src/db/db.d.ts](/src/db/db.d.ts) | TypeScript | 78 | 4 | 13 | 95 |
| [src/db/migrations/1766807113101\_change-timezone.ts](/src/db/migrations/1766807113101_change-timezone.ts) | TypeScript | 8 | 0 | 4 | 12 |
| [src/db/migrations/1766816366988\_create-functions.ts](/src/db/migrations/1766816366988_create-functions.ts) | TypeScript | 18 | 0 | 4 | 22 |
| [src/db/migrations/1766829006629\_create-users-table.ts](/src/db/migrations/1766829006629_create-users-table.ts) | TypeScript | 32 | 0 | 5 | 37 |
| [src/db/migrations/1766858329025\_create-medical-reports-table.ts](/src/db/migrations/1766858329025_create-medical-reports-table.ts) | TypeScript | 14 | 0 | 4 | 18 |
| [src/db/migrations/1766858405462\_create-admins-table.ts](/src/db/migrations/1766858405462_create-admins-table.ts) | TypeScript | 26 | 0 | 5 | 31 |
| [src/db/migrations/1766858637231\_create-domains-table.ts](/src/db/migrations/1766858637231_create-domains-table.ts) | TypeScript | 11 | 0 | 4 | 15 |
| [src/db/migrations/1766858874633\_create-doctors-table.ts](/src/db/migrations/1766858874633_create-doctors-table.ts) | TypeScript | 36 | 0 | 6 | 42 |
| [src/db/schema.ts](/src/db/schema.ts) | TypeScript | 27 | 0 | 7 | 34 |
| [src/form/schema/admin.ts](/src/form/schema/admin.ts) | TypeScript | 18 | 0 | 2 | 20 |
| [src/form/schema/doctor.ts](/src/form/schema/doctor.ts) | TypeScript | 28 | 0 | 4 | 32 |
| [src/form/schema/domain.ts](/src/form/schema/domain.ts) | TypeScript | 9 | 0 | 2 | 11 |
| [src/form/schema/medicalReport.ts](/src/form/schema/medicalReport.ts) | TypeScript | 12 | 0 | 3 | 15 |
| [src/form/schema/user.ts](/src/form/schema/user.ts) | TypeScript | 29 | 0 | 3 | 32 |
| [src/form/validator.ts](/src/form/validator.ts) | TypeScript | 17 | 0 | 4 | 21 |
| [src/repository/AdminRepository.ts](/src/repository/AdminRepository.ts) | TypeScript | 75 | 0 | 13 | 88 |
| [src/repository/DoctorRepository.ts](/src/repository/DoctorRepository.ts) | TypeScript | 89 | 0 | 13 | 102 |
| [src/repository/DomainRepository.ts](/src/repository/DomainRepository.ts) | TypeScript | 70 | 0 | 14 | 84 |
| [src/repository/UserRepository.ts](/src/repository/UserRepository.ts) | TypeScript | 136 | 0 | 19 | 155 |
| [src/rpc/errorCodes.ts](/src/rpc/errorCodes.ts) | TypeScript | 0 | 0 | 1 | 1 |
| [src/rpc/map/domain.ts](/src/rpc/map/domain.ts) | TypeScript | 15 | 0 | 3 | 18 |
| [src/rpc/map/user.ts](/src/rpc/map/user.ts) | TypeScript | 22 | 0 | 3 | 25 |
| [src/rpc/procedure/admin.ts](/src/rpc/procedure/admin.ts) | TypeScript | 50 | 0 | 8 | 58 |
| [src/rpc/procedure/doctor.ts](/src/rpc/procedure/doctor.ts) | TypeScript | 56 | 0 | 8 | 64 |
| [src/rpc/procedure/domain.ts](/src/rpc/procedure/domain.ts) | TypeScript | 39 | 0 | 5 | 44 |
| [src/rpc/procedure/user.ts](/src/rpc/procedure/user.ts) | TypeScript | 84 | 0 | 14 | 98 |
| [src/server.ts](/src/server.ts) | TypeScript | 27 | 0 | 8 | 35 |
| [src/service/AdminService.ts](/src/service/AdminService.ts) | TypeScript | 23 | 0 | 7 | 30 |
| [src/service/DoctorService.ts](/src/service/DoctorService.ts) | TypeScript | 23 | 0 | 8 | 31 |
| [src/service/DomainService.ts](/src/service/DomainService.ts) | TypeScript | 20 | 0 | 5 | 25 |
| [src/service/UserService.ts](/src/service/UserService.ts) | TypeScript | 26 | 0 | 6 | 32 |
| [src/utils/handlePgError.ts](/src/utils/handlePgError.ts) | TypeScript | 6 | 0 | 2 | 8 |
| [src/utils/handleProcedureError.ts](/src/utils/handleProcedureError.ts) | TypeScript | 19 | 0 | 5 | 24 |
| [tsconfig.json](/tsconfig.json) | JSON with Comments | 23 | 16 | 6 | 45 |
| [vitest.config.ts](/vitest.config.ts) | TypeScript | 9 | 0 | 1 | 10 |

[Summary](results.md) / Details / [Diff Summary](diff.md) / [Diff Details](diff-details.md)