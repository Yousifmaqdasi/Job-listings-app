




import { Request, Response } from "express";




export const getUsers = (req: Request, res: Response) => {

}


export const getUsersById = (req: Request, res: Response) => {

}


export const createUser = async (req: Request, res: Response) => {

    try {
        const {firstName, lastName, email, phoneNumber, password} = req.body
    } 
    
    catch (error) {
        res.status(500).json({error: 'Something went wrong'})
    }
}


export const updateUser = (req: Request, res: Response) => {

}


export const deleteUser = (req: Request, res: Response) => {

}

