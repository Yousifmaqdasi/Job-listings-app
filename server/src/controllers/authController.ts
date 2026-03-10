

import { Request, Response, NextFunction } from "express";
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import { validateSignInForm } from "../schemas/userSignInSchema";
import bcrypt from 'bcrypt';
import { db } from "../database";
import { usersTable } from "../database/schemas/userSchema";
import { eq } from "drizzle-orm";
import { notFound } from "../errors/httpErrors";
import { generateAccessToken, generateRefreshToken } from "../utils/generateAuthTokens";
import { clearAuthTokens } from "../utils/clearAuthTokens";
import jwt from 'jsonwebtoken'


interface AuthRequest extends Request {
    userId?: number
}


export const registerUser = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const result = validateSignUpForm(req.body)
        if(!result.success) return res.status(400).json({message: 'Invalid request data'})

        const {firstName, lastName, email, phoneNumber, password} = result.data

        const hashedPassword = await bcrypt.hash(password, 12)
        

        const newUser = await db.insert(usersTable)
        .values({
            firstName, 
            lastName,
            email,
            phoneNumber,
            password: hashedPassword
        })
        .onConflictDoNothing({target: usersTable.email})
        .returning({
            id: usersTable.id,
            firstName: usersTable.firstName,
            lastName: usersTable.lastName,
            email: usersTable.email,
            phoneNumber: usersTable.phoneNumber
        })


        if(newUser.length === 0) return res.status(409).json({message: 'User already exists'})

        generateAccessToken(res, newUser[0].id)
        generateRefreshToken(res, newUser[0].id)
        
        res.status(201).json(newUser[0])
    } 
    
    catch (error) {
        next(error)
    }
}



export const loginUser = async (req: Request, res: Response, next: NextFunction) => {

    try {

        const result = validateSignInForm(req.body);
        if(!result.success) return res.status(400).json({message: 'Could not login'})

        const {email, password} = result.data

        const userInfo = await db
        .select({
            id: usersTable.id,
            email: usersTable.email,
            firstName: usersTable.firstName,
            passwordHash: usersTable.password
        })
        .from(usersTable)
        .where(eq(usersTable.email, email))

        const user = userInfo[0]

        
        if(!user) return res.status(400).json({message: 'Invalid credentials'})
            
        const passwordMatch = await bcrypt.compare(password, user.passwordHash)

        if(!passwordMatch) return res.status(400).json({message: 'Invalid credentials'})

        generateAccessToken(res, user.id)
        generateRefreshToken(res, user.id)

        res.json({ message: "Logged in successfully", firstName: user.firstName })
    } 
    
    catch (error) {
        next(error)
    }
}



export const logOutUser = (req: AuthRequest, res: Response, next: NextFunction) => {

    clearAuthTokens(res)

    res.status(200).json({message: "Logged out successfully"})
}




export const getMe = async (req: AuthRequest, res: Response, next: NextFunction) => {

    try {
        if(!req.userId) return res.status(401).json({message: "Not Authorized"})
            
        const user = await db.select({
            id: usersTable.id,
            firstName: usersTable.firstName,
            lastName: usersTable.lastName,
            email: usersTable.email,
            phoneNumber: usersTable.phoneNumber
        })
        .from(usersTable)
        .where(eq(usersTable.id, req.userId))
        
        if(user.length === 0) return next(notFound("User was not found"))
        
        res.status(200).json(user[0])
    } 

    catch (error) {
        next(error) 
    }
}



export const refreshToken = (req: Request, res: Response, next: NextFunction) => {

    try {
        const refreshToken = req.cookies.refreshToken
        
        if(!refreshToken) return res.status(401).json({message: "Not Authorized"})

        const secret = process.env.JWT_REFRESH_TOKEN_SECRET
        if(!secret) throw new Error('JWT secret not defined')
            
        const decoded = jwt.verify(refreshToken, secret) as {userId: number}
        const userId = decoded.userId

        if (!userId) return res.status(401).json({ message: "Invalid token payload" });

        generateAccessToken(res, userId)

        res.json({message: "Token was refreshed"})  
    } 
    
    catch (error) {
        next(error)
    }
}