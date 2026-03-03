


import { Router } from "express";
import { registerUser, loginUser, getMe, logOutUser } from "../controllers/authController";
import { authenticate } from "../middleware/authMiddleware";


export const authRouter = Router()

authRouter.get('/me', authenticate, getMe)
authRouter.post('/register', registerUser)
authRouter.post('/login', loginUser)
authRouter.post('/logout', authenticate, logOutUser)
