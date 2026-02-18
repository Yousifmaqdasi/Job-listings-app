

import { Router } from "express";
import { register } from "../controllers/authController";


export const authRouter = Router()


// Create (register) a user
authRouter
    .post('/', register)