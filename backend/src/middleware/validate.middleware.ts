import type { NextFunction, Request, Response } from "express"
import { ZodType } from "zod"

export const validate =
    <T>(schema: ZodType<T>) =>
    (req: Request, res: Response, next: NextFunction) => {
        req.body = schema.parse(req.body)
        next()
    }
