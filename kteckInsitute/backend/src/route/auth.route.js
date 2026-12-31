import {Router} from 'express'
import { authRegisterController } from '../controllers/auth.controller.js'

const router=Router()

router.post("/register",authRegisterController)


export default router