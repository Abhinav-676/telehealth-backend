# RPC Procedures Documentation

This document describes the available RPC procedures in the application.

## Table of Contents

- [AdminProcedure](#adminprocedure)
- [DoctorProcedure](#doctorprocedure)
- [DomainProcedure](#domainprocedure)
- [UserProcedure](#userprocedure)

---

## AdminProcedure

Handles administrative operations.

### `find`
Retrieves a single admin based on unique parameters.
- **Input**: `{ param: UniqueAdminParams }`
- **Returns**: `Promise<AdminDto | null>`

### `findAll`
Retrieves a list of all admins.
- **Input**: `void`
- **Returns**: `Promise<AdminDto[]>`

### `create`
Creates a new admin account.
- **Input**: `{ data: CreateAdminDto }`
- **Returns**: `Promise<AdminDto>`
- **Notes**: Hashes password before storage.

### `update`
Updates an existing admin's information.
- **Input**: `{ data: UpdateAdminDto, id: string }`
- **Returns**: `Promise<AdminDto>`

---

## DoctorProcedure

Handles doctor-related operations.

### `find`
Retrieves a single doctor based on unique parameters.
- **Input**: `{ param: UniqueDoctorParams }`
- **Returns**: `Promise<DoctorDto | null>`

### `findAll`
Retrieves a list of doctors, optionally filtered by status.
- **Input**: `{ status?: 'waiting' | 'verified' | 'blacklisted' }`
- **Returns**: `Promise<DoctorDto[]>`

### `create`
Creates a new doctor profile.
- **Input**: `{ data: CreateDoctorDto }`
- **Returns**: `Promise<DoctorDto>`
- **Notes**: Hashes password and generates a global doctor ID.

### `update`
Updates an existing doctor's information.
- **Input**: `{ data: UpdateDoctorDto, id: string }`
- **Returns**: `Promise<DoctorDto>`

### `blacklistDoctor`
Sets a doctor's status to 'blacklisted'.
- **Input**: `{ userId: string }`
- **Returns**: `Promise<void>`

### `removeBlacklistDoctor`
Sets a doctor's status back to 'waiting'.
- **Input**: `{ userId: string }`
- **Returns**: `Promise<void>`

---

## DomainProcedure

Handles domain (specialization/department) operations.

### `findAll`
Retrieves a list of all domains.
- **Input**: `void`
- **Returns**: `Promise<DomainDto[]>`

### `create`
Creates a new domain.
- **Input**: `{ data: CreateDomainDto }`
- **Returns**: `Promise<DomainDto>`

### `update`
Updates an existing domain.
- **Input**: `{ data: UpdateDomainDto, id: number }`
- **Returns**: `Promise<DomainDto>`

---

## UserProcedure

Handles user (patient) operations.

### `find`
Retrieves a single user based on unique parameters.
- **Input**: `{ param: UniqueUserParams }`
- **Returns**: `Promise<UserDto | null>`

### `findAll`
Retrieves a list of users, filtered by blacklist status.
- **Input**: `{ isBlackListed: boolean }`
- **Returns**: `Promise<UserDto[]>`

### `create`
Creates a new user account.
- **Input**: `{ data: CreateUserDto }`
- **Returns**: `Promise<UserDto>`
- **Notes**: Hashes password before storage.

### `update`
Updates an existing user's information.
- **Input**: `{ data: UpdateUserDto, id: string }`
- **Returns**: `Promise<UserDto>`

### `addMedicalReport`
Adds a medical report for a user.
- **Input**: `{ data: CreateMedicalReportDto }`
- **Returns**: `Promise<MedicalReportDto>`

### `getMedicalReports`
Retrieves all medical reports for a specific user.
- **Input**: `{ userId: string }`
- **Returns**: `Promise<MedicalReportDto[]>`

### `updateMedicalReport`
Updates an existing medical report.
- **Input**: `{ data: UpdateMedicalReport, id: string }`
- **Returns**: `Promise<MedicalReportDto>`

### `deleteMedicalReport`
Deletes a medical report.
- **Input**: `{ id: string }`
- **Returns**: `Promise<void>`

### `blacklistUser`
Marks a user as blacklisted.
- **Input**: `{ userId: string }`
- **Returns**: `Promise<void>`

### `removeBlacklistUser`
Removes the blacklist status from a user.
- **Input**: `{ userId: string }`
- **Returns**: `Promise<void>`
