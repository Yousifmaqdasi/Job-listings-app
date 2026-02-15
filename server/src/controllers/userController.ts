


import { Request, Response, NextFunction } from "express";
import {pool} from '../db'
import { notFound } from "../errors/httpErrors"; // USE THIS LATER ALONGSIDE NEXT() FOR ERROR HANDLING
import { validateSignUpForm } from "../schemas/userSignUpSchema";
import { validateUpdateUserSchema } from "../schemas/updateUserSchema";



export const getUsers = async (req: Request, res: Response) => {
    
    try {
        const data = await pool.query('SELECT id, first_name, last_name, email FROM users')
        res.status(200).json(data.rows);
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}



export const getUsersById = async (req: Request, res: Response) => {

    try {
        const {id} = req.params;
        const user = await pool.query(`SELECT id, first_name, last_name, email FROM users WHERE id = $1`, [id]);

        if(user.rowCount === 0) return res.status(404).json({message: 'No user was found'})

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
        const {id} = req.params
        const result = validateUpdateUserSchema(req.body)
        
        if(!result.success) return res.status(400).json({message: 'Could not update user info'})

        const {firstName, lastName, email, phoneNumber} = result.data

        const data = await pool.query(
            'UPDATE users SET first_name = $1, last_name = $2, email = $3,  phone_number = $4 WHERE id = $5 RETURNING *',
            [firstName, lastName, email, phoneNumber, id]
        )

        if(data.rowCount === 0) return res.status(404).json({message: 'User not found'})

        res.status(200).json(data.rows[0])

        // CHANGE PATCH TO PUT
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}



export const deleteUser = async (req: Request, res: Response) => {

}

