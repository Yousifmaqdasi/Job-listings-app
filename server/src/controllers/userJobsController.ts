



import { Request, Response, NextFunction } from "express";
import { savedJobsTable } from "../database/schemas/userJobsSchema";
import { validateUserJobSchema } from "../schemas/userJobSchema";
import { db } from "../database";
import jwt from "jsonwebtoken";
import { eq, and } from "drizzle-orm";




export const getJobs = (req: Request, res: Response, next: NextFunction) => {

}




export const getJobsById = (req: Request, res: Response, next: NextFunction) => {

}




export const addJob = async (req: Request, res: Response, next: NextFunction) => {

    try {

        const authHeader = req.headers['authorization']

        const token = authHeader && authHeader.split(' ')[1]
        if(!token) return res.status(401).json({message: "Unauthorized"})

        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {userId: number}
        const userId = decoded.userId

        if (!userId) {
            return res.status(401).json({ message: "Invalid token payload" })
        }

        const result = validateUserJobSchema(req.body)
        if(!result.success) return res.status(400).json({message: "Invalid request data"})

        const jobId = result.data.jobId

        const newSavedJob = await db.insert(savedJobsTable)
        .values({userId, jobId})
        .onConflictDoNothing({target: [savedJobsTable.userId, savedJobsTable.jobId]})
        .returning({
            id: savedJobsTable.id,
            userId: savedJobsTable.userId,
            jobId: savedJobsTable.jobId
        })

        if(newSavedJob.length === 0) return res.status(400).json({message: "Job is already saved"})
        
        res.status(201).json(newSavedJob[0])
    } 
    
    catch (error) {
        next(error)
    }
}



export const replaceJob = (req: Request, res: Response, next: NextFunction) => {

}



export const updateJobFields = (req: Request, res: Response, next: NextFunction) => {

}



export const removeJob = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const authHeader = req.headers['authorization']

        const token = authHeader && authHeader.split(' ')[1]
        if(!token) return res.status(401).json({message: "Unauthorized"})

        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {userId: number}
        const userId = decoded.userId

        if (!userId) {
            return res.status(401).json({ message: "Invalid token payload" })
        }

        const jobId = req.params.id as string

        const removedJob = await db
        .delete(savedJobsTable)
        .where(
            and(
                eq(savedJobsTable.jobId, jobId),
                eq(savedJobsTable.userId, userId)
            )
        )

        res.status(200).json({message: "Job was removed"})
    } 
    
    catch (error) {
        next(error)
    }
}