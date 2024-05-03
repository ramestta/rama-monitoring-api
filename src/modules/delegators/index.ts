import delegatorRouter from "./rest/routes"
import type { Express } from "express"

export default {
    init: (app: Express) => {
        app.use("/api/v1/delegators", delegatorRouter)
        console.log("[module]: delegators module successfully loaded")
    }
}