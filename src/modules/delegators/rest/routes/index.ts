import express from "express"
import { getAllDelegator, getDelegatorById } from "../controllers"
// import { validatorRestMiddleware } from "../../../../middlewares/authMiddleware"

const router = express.Router()

router.get("/one", getDelegatorById)
router.get("/all", getAllDelegator)


export default router