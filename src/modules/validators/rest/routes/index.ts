import express from "express"
import { getValidatorById, getAllValidator, getTotalValidators, getSignerAddress } from "../controllers"
// import { validatorRestMiddleware } from "../../../../middlewares/authMiddleware"

const router = express.Router()

router.get("/me", getValidatorById)
router.get("/all", getAllValidator)
router.get("/totalValidator", getTotalValidators)
router.get("/signer-eth-balances", getSignerAddress)


export default router