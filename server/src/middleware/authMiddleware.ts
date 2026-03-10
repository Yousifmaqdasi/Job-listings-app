


import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'


interface AuthRequest extends Request {
    userId?: number
}


export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    
    try {
        const token = req.cookies.accessToken
        if(!token) return res.status(401).json({message: "Not Authorized"})

        const secret = process.env.JWT_ACCESS_TOKEN_SECRET
        if(!secret) throw new Error('JWT secret not defined')

        const decoded = jwt.verify(token, secret) as {userId: number}
        const userId = decoded.userId

        if (!userId) return res.status(401).json({ message: "Invalid token payload" });

        req.userId = userId

        next()
    } 

    catch (error) {
        res.status(401).json({error: 'Not Authorized'})
    }
}