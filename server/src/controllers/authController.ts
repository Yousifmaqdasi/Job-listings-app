

import { Request, Response, NextFunction } from "express";
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import { validateSignInForm } from "../schemas/userSignInSchema";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from "../database";
import { usersTable } from "../database/schemas/userSchema";
import { eq } from "drizzle-orm";
import { notFound } from "../errors/httpErrors";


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


        const accessToken = jwt.sign(
            {userId: user.id},
            process.env.JWT_ACCESS_TOKEN_SECRET!,
            {expiresIn: '30m'}
        )

        const refreshToken = jwt.sign(
            {userId: user.id},
            process.env.JWT_REFRESH_TOKEN_SECRET!,
            {expiresIn: '14d'}
        )


        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,
            maxAge: 30 * 60 * 1000
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            maxAge: 14 * 24 * 60 * 60 * 1000
        })

        res.json({ message: "Logged in successfully" })
    } 
    
    catch (error) {
        next(error)
    }
}



export const logOut = (req: AuthRequest, res: Response, next: NextFunction) => {

    res.clearCookie("accessToken", {
        httpOnly: true,
        secure: false,
    })

    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
    })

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