import type { Response, NextFunction } from "express"
import { asyncMiddleware } from "../../../../middlewares/asyncMiddleware"
import { Request } from '../../../../middlewares/authMiddleware'
import { AllCheckpoint, CheckpointById } from "../../repositories"

export const getCheckpointById = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {
        const data = await CheckpointById(`${req.query.id}`, { checkpoint: true })
        return res.status(200).json({ message: "success", data: data })

    } catch (error) {
        return res.status(400).json({ success: false, error: error })
    }
})

export const getAllcheckpoint = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {
        const data = await AllCheckpoint({ checkpoint: true })
        console.log({ data })
        return res.status(200).json({
            success: true,
            message: "fetched successfully",
            data: data
        })


    } catch (error) {
        console.log({ error })
        return res.status(400).json({ success: false, error: error })
    }
})