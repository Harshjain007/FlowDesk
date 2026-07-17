import { Router } from "express"
import healthRouter from "./health.route"

const v1Router = Router()

v1Router.use(healthRouter)

export default v1Router
