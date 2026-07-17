import { Router } from "express"

const router = Router()

router.get("/health", (_req, res) => {
    res.status(200).json({
        success: true,
        uptime: process.uptime(),
        service: "FlowDesk API",
    })
})

export default router
