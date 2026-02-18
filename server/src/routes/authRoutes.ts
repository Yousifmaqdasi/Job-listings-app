

import { Router } from "express";
import { register, login } from "../controllers/authController";


export const authRouter = Router()


// Create (register) a user
authRouter.post('/register', register)
authRouter.post('/login', login)