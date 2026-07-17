import { Router } from "express"
import v1Router from "./v1/index"

const router = Router()

router.get("/", (_, res) => {
    res.json({ success: true, message: "FlowDesk API is running" })
})

router.use("/v1", v1Router)

export default router
