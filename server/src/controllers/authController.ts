

import { Request, Response, NextFunction } from "express";
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import { validateSignInForm } from "../schemas/userSignInSchema";
import bcrypt from 'bcrypt';
import {pool} from '../db';
import { notFound } from "../errors/httpErrors";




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
            RETURNING id, first_name, last_name, email, phone_number`,
            [firstName, lastName, email, phoneNumber, hashedPassword]
        )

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

        if(data.rowCount === 0) return res.status(400).json({message: 'Invalid credentials'})

        const user = data.rows[0]

        const passwordMatch = await bcrypt.compare(password, user.password_hash)

        if(!passwordMatch) return res.status(400).json({message: 'Invalid credentials'})
        
        res.json({message: 'Login successful!', user: {
            id: user.id,
            first_name: user.first_name,
            email: user.email
        }})
    } 
    
    catch (error) {
        next(error)
    }
}