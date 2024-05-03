import checkpointRouter from "./rest/routes"
import type { Express } from "express"

export default {
    init: (app: Express) => {
        app.use("/api/v1/monitor/checkpoints", checkpointRouter)
        console.log("[module]: checkpoint module successfully loaded")
    }
}