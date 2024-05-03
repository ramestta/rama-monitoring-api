import type { Response, NextFunction } from "express"
import { asyncMiddleware } from "../../../../middlewares/asyncMiddleware"
import { Request } from '../../../../middlewares/authMiddleware'
import { AllValidator, SignerAddress, ValidatorById } from "../../repositories"

export const getValidatorById = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {
        const data = await ValidatorById(`${req.query.id}`, { validator: true })
        return res.status(200).json({ message: "success", data: data })

    } catch (error) {
        return res.status(400).json({ success: false, error: error })
    }
})

export const getAllValidator = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {

        const data = await AllValidator({ validator: true })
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

export const getTotalValidators = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {

        const data = await AllValidator({ validator: true })
        const totalValidators = data?.length; // Count total validators

        return res.status(200).json({
            success: true,
            message: "fetched successfully",
            data: totalValidators
        })


    } catch (error) {
        console.log({ error })
        return res.status(400).json({ success: false, error: error })
    }
})

export const getSignerAddress = asyncMiddleware(async (req: Request, res: Response, _next: NextFunction) => {
    try {
        const data = await SignerAddress({ validator: true })
        // const Signer = data?.signer
        // console.log({ Signer })
        return res.status(200).json({ message: "success", data: data })

    } catch (error) {
        return res.status(400).json({ success: false, error: error })
    }
})



