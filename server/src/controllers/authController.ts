

import { Request, Response, NextFunction } from "express";
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import { validateSignInForm } from "../schemas/userSignInSchema";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from "../database";
import { usersTable } from "../database/schemas/userSchema";
import { eq } from "drizzle-orm";



export const register = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const result = validateSignUpForm(req.body)
        if(!result.success) return res.status(400).json({message: 'Could not register user'})

        const {firstName, lastName, email, phoneNumber, password} = result.data

        const hashedPassword = await bcrypt.hash(password, 12)
        

        const newUser = await db
        .insert(usersTable)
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



export const login = async (req: Request, res: Response, next: NextFunction) => {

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


        const token = jwt.sign(
            {userId: user.id, firstName: user.firstName},
            process.env.JWT_SECRET!,
            {expiresIn: '1d'}
        )

        res.status(200).json({token: token, firstName: user.firstName, userId: user.id})
    } 
    
    catch (error) {
        next(error)
    }
}