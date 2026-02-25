



import { Request, Response, NextFunction } from "express";
import { savedJobsTable } from "../database/schemas/userJobsSchema";
import { validateUserJobSchema } from "../schemas/userJobSchema";
import { db } from "../database";
import { eq, and } from "drizzle-orm";
import { notFound } from "../errors/httpErrors";




export const getJobs = async (req: Request, res: Response, next: NextFunction) => {

    try {
        const userId = (req as any).userId

        const jobs = await db.select({
            jobId: savedJobsTable.jobId
        })
        .from(savedJobsTable)
        .where(eq(savedJobsTable.userId, userId))

        if(jobs.length === 0) return next(notFound('No job was found'))
        
        res.status(200).json(jobs)
    } 
    
    catch (error) {
        next(error)
    }
}




export const getJobsById = (req: Request, res: Response, next: NextFunction) => {

}




export const addJob = async (req: Request, res: Response, next: NextFunction) => {

    try {

        const result = validateUserJobSchema(req.body)
        if(!result.success) return res.status(400).json({message: "Invalid request data"})

        const userId = (req as any).userId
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

        const userId = (req as any).userId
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