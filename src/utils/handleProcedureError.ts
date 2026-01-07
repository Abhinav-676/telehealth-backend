import { JSONRPCErrorException } from "json-rpc-2.0";
import { ValidationError } from "../Error/ValidationError.js";
import { PGError } from "../Error/PGError.js";
import { UniqueConstraintFail } from "../Error/UnqiueConstraintFail.js";
import { NoResultError } from "kysely";

const INTERNAL_SERVER_ERROR = 100
const VALIDATION_ERROR = 200
const DUPLICATE_FIELD = 300
const NOT_FOUND_ERROR = 400

export function handleProcedureError(err: unknown) {
    if (err instanceof ValidationError) {
        return new JSONRPCErrorException(err.name, VALIDATION_ERROR, { ...err.errors })
    }

    if (err instanceof PGError) {
        return new JSONRPCErrorException(err.message, Number(err.code))
    }

    if (err instanceof NoResultError) {
        return new JSONRPCErrorException("Resource Not Found", NOT_FOUND_ERROR)
    }

    if (err instanceof UniqueConstraintFail) {
        return new JSONRPCErrorException(err.name, DUPLICATE_FIELD, { fields: err.fields })
    }

    return new JSONRPCErrorException("Internal Server Error", INTERNAL_SERVER_ERROR)
}