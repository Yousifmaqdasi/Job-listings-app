

import { Request, Response, NextFunction } from "express";
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import { validateSignInForm } from "../schemas/userSignInSchema";
import bcrypt from 'bcrypt';
import { pool } from "../database/index";
import jwt from 'jsonwebtoken'



export const register = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const result = validateSignUpForm(req.body)
        if(!result.success) return res.status(400).json({message: 'Could not register user'})

        const {firstName, lastName, email, phoneNumber, password} = result.data

        const hashedPassword = await bcrypt.hash(password, 12)
        
        const data = await pool.query (
            `INSERT INTO users 
            (first_name, last_name, email, phone_number, password_hash)
            VALUES ($1, $2, $3, $4, $5)
            ON CONFLICT (email) DO NOTHING
            RETURNING id, first_name, last_name, email, phone_number`,
            [firstName, lastName, email, phoneNumber, hashedPassword]
        )

        if(data.rowCount === 0) return res.status(409).json({message: 'User already exists'})

        res.status(201).json(data.rows[0])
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

        const data = await pool.query (
            `SELECT id, email, first_name, password_hash
            FROM users 
            WHERE email = $1`,
            [email]
        )

        const user = data.rows[0]
        
        if(!user) return res.status(400).json({message: 'Invalid credentials'})
            

        const passwordMatch = await bcrypt.compare(password, user.password_hash)

        if(!passwordMatch) return res.status(400).json({message: 'Invalid credentials'})


        const token = jwt.sign(
            {userId: user.id},
            process.env.JWT_SECRET!,
            {expiresIn: '1d'}
        )

        res.status(200).json({token: token})
    } 
    
    catch (error) {
        next(error)
    }
}