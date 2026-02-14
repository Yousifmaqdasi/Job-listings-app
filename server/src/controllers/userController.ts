


import { Request, Response, NextFunction } from "express";
import {pool} from '../db'
import { notFound } from "../errors/httpErrors"; // USE THIS LATER ALONGSIDE NEXT() FOR ERROR HANDLING
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import { validateUpdateUserSchema } from "../schemas/updateUserSchema";



export const getUsers = async (req: Request, res: Response) => {
    
    try {
        const data = await pool.query('SELECT * FROM users')
        res.status(200).json(data.rows);
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}



export const getUsersById = async (req: Request, res: Response) => {

    try {
        const {id} = req.params;
        const user = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);

        if(user.rows.length === 0) return res.status(404).json({message: 'No user was found'})

        res.status(200).json(user.rows[0])
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}


export const createUser = async (req: Request, res: Response) => {

    try {
        
        const result = validateSignUpForm(req.body)
        
        if(!result.success) return res.status(400).json({message: 'Could not create user'})

        const {firstName, lastName, email, phoneNumber, password} = result.data
        
        const data = await pool.query (
            `INSERT INTO users 
            (first_name, last_name, email, phone_number, password_hash)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, first_name, last_name, email`,
            [firstName, lastName, email, phoneNumber, password]
        )

        res.status(201).json(data.rows[0])
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}



export const updateUser = async (req: Request, res: Response) => {

    try {
        const result = validateUpdateUserSchema(req.body)
        
        if(!result.success) return res.status(400).json({message: 'Could not update user info'})

        const {firstName, lastName, email, phoneNumber} = result.data

        // CONTINUE HERE LATER

    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }

    
}



export const deleteUser = async (req: Request, res: Response) => {

}

