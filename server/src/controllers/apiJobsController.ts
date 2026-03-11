


import { Request, Response, NextFunction } from "express";
import { jobsResponseSchema, Job } from "../schemas/jobSchema";
import { notFound } from "../errors/httpErrors";


export const getApiJobs = async (req: Request, res: Response, next: NextFunction) => {

    const page = req.query.page ||  "1"
    
    try {
        const response  = await fetch(`https://www.arbeitnow.com/api/job-board-api?page=${page}`)
        
        if(!response.ok) {
            return next(new Error('API request failed'))
        }
        
        const data = await response.json()
        const validatedData = jobsResponseSchema.safeParse(data)

        if (!validatedData.success) {
            console.log(validatedData.error);
            return next(new Error("Invalid API response"));
        }

        res.json(validatedData.data)
    } 
    
    catch (error) {
        next(error)
    }
}


export const getApiJobsById = async (req: Request, res: Response, next: NextFunction) => {

    const page = (req.query.page) || "1"
    const id = req.params.id

    try {
        const response  = await fetch(`https://www.arbeitnow.com/api/job-board-api?page=${page}`)
        
        if(!response.ok) {
            return next(new Error('API request failed'))
        }
        
        const data = await response.json()
        const validatedData = jobsResponseSchema.safeParse(data)

        if (!validatedData.success) {
            console.log(validatedData.error);
            return next(new Error("Invalid API response"));
        }

        const job = validatedData.data?.data.find((job: Job) => job.slug === id)

        if(!job) return next(notFound('No job was found'))

        res.json(job)
    } 
    
    catch (error) {
        next(error)
    }
}

