


import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'



export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    
    try {
        
        const authHeader = req.headers['authorization']
        
        const token = authHeader && authHeader.split(' ')[1]
        if(!token) return res.status(401).json({message: "Unauthorized"})

        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {userId: number}
        const userId = decoded.userId

        if (!userId) return res.status(401).json({ message: "Invalid token payload" });

        (req as any).userId = userId
        next()
    } 

    catch (error) {
        next(error)
    }
}