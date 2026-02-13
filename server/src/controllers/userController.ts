


import { Request, Response } from "express";
import {pool} from '../db'




export const getUsers = async (req: Request, res: Response) => {
    
    try {
        const result = await pool.query('SELECT * FROM users')
        res.status(200).json(result.rows);
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}



export const getUsersById = async (req: Request, res: Response) => {

}


export const createUser = async (req: Request, res: Response) => {

    try {
        const {firstName, lastName, email, phoneNumber, password} = req.body
        
        const result = await pool.query (
            `INSERT INTO users 
            (first_name, last_name, email, phone_number, password_hash)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, first_name, last_name, email`,
            [firstName, lastName, email, phoneNumber, password]
        )

        res.status(201).json(result.rows[0])
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}



export const updateUser = async (req: Request, res: Response) => {

}



export const deleteUser = async (req: Request, res: Response) => {

}

