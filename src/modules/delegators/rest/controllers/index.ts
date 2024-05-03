import type { Response, NextFunction } from "express"
import { asyncMiddleware } from "../../../../middlewares/asyncMiddleware"
import { Request } from '../../../../middlewares/authMiddleware'
import { AllDelegator, DelegatorById } from "../../repositories"

export const getDelegatorById = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {
        const data = await DelegatorById(`${req.query.id}`, { delegator: true })
        return res.status(200).json({ message: "success", data: data })

    } catch (error) {
        return res.status(400).json({ success: false, error: error })
    }
})

export const getAllDelegator = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {

        const data = await AllDelegator({ delegator: true })
        console.log("controller===>20", data)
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

