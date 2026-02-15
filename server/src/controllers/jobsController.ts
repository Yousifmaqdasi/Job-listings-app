


import { Request, Response, NextFunction } from "express";
import { jobsResponseSchema, Job } from "../schemas/jobSchema";
import { notFound } from "../errors/httpErrors";


let cachedJobs: { data: Job[] } | null = null

// ADD PAGINATION


export const getJobs = async (req: Request, res: Response, next: NextFunction) => {

    if(cachedJobs) {
        return res.json(cachedJobs)
    }
    
    try {
        const response  = await fetch(`https://data.usajobs.gov/api/search`, {
            headers: {
                "Host": 'data.usajobs.gov',          
                "User-Agent": process.env.USAJOBS_USER_AGENT!,          
                "Authorization-Key": process.env.USAJOBS_API_KEY!     
            }  
        })
        
        if(!response.ok) {
            return next(new Error('API request failed'))
        }
        
        const data = await response.json()
        const validatedData = jobsResponseSchema.safeParse(data)

        if(!validatedData.success) return next(new Error('Invalid API response'))
        
        cachedJobs = validatedData.data

        res.json(validatedData.data)
    } 
    
    catch (error) {
        next(error)
    }
}



export const getJobsById = (req: Request, res: Response, next: NextFunction) => {

    if(!cachedJobs) {
        return next(notFound('No job was found'))
    }
    
    const job = cachedJobs.data.find((j => j.job_id === req.params.id))
    
    if(!job) return next(notFound('No job was found'))
    
    res.status(200).json(job)
}

