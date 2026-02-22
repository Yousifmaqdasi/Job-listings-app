


import { Request, Response, NextFunction } from "express";
import { notFound } from "../errors/httpErrors";
import { validateUpdateUserSchema } from "../schemas/updateUserSchema";
import { db } from "../database/index";
import { usersTable } from "../database/schemas/userSchema";
import { eq } from "drizzle-orm";


export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
    
    try {

        const users = await db.select({
            id: usersTable.id,
            firstName: usersTable.firstName,
            lastName: usersTable.lastName,
            email: usersTable.email
        })
        .from(usersTable)

        if(users.length === 0) return next(notFound("No users were found"))
        
        res.status(200).json(users)
    } 
    
    catch (error) {
        next(error)
    }
}


export const getUsersById = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const {id} = req.params;

        const user = await db.select({
            id: usersTable.id,
            firstName: usersTable.firstName,
            lastName: usersTable.lastName,
            email: usersTable.email,
            phoneNumber: usersTable.phoneNumber
        })
        .from(usersTable)
        .where(eq(usersTable.id, Number(id)))
        
        if(user.length === 0) return next(notFound("User was not found"))
        
        res.status(200).json(user[0])
    } 
    
    catch (error) {
        next(error)
    }
}


export const updateUser = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const {id} = req.params
        const result = validateUpdateUserSchema(req.body)
        
        if(!result.success) return res.status(400).json({message: 'Could not update user info'})

        const {firstName, lastName, email, phoneNumber} = result.data

        const updatedUser = await db
        .update(usersTable)
        .set({
            firstName,
            lastName,
            email,
            phoneNumber
        })
        .where(eq(usersTable.id, Number(id)))
        .returning({
            id: usersTable.id,
            firstName: usersTable.firstName,
            lastName: usersTable.lastName,
            email: usersTable.email,
            phoneNumber: usersTable.phoneNumber
        })

        
        if(updatedUser.length === 0) return next(notFound('User was not found'))

        res.status(200).json(updatedUser[0])
    } 
    
    catch (error) {
        next(error)
    }
}



export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const {id} = req.params 

        
        const deletedUser = await db
        .delete(usersTable)
        .where(eq(usersTable.id, Number(id)))
        .returning({id: usersTable.id})

        if(deletedUser.length === 0) return next(notFound('User was not found'))
        
        res.status(204).send()
    } 
    
    catch (error) {
        next(error)
    }
}


