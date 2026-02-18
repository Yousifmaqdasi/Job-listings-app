

import { Request, Response, NextFunction } from "express"
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import bcrypt from 'bcrypt'
import {pool} from '../db'


export const register = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const result = validateSignUpForm(req.body)
        
        if(!result.success) return res.status(400).json({message: 'Could not create user'})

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