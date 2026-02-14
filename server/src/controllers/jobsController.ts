


import { Request, Response } from "express";
import { jobsResponseSchema, Job } from "../schemas/jobSchema";


let cachedJobs: { data: Job[] } | null = null


export const getJobs = async (req: Request, res: Response) => {

    if(cachedJobs) {
        return res.json(cachedJobs)
    }
    
    try {
        const response  = await fetch("https://jsearch.p.rapidapi.com/search?query=developer%20jobs&page=1&num_pages=1&country=us&date_posted=all", {
            headers: {
                'x-rapidapi-host': 'jsearch.p.rapidapi.com',
                'x-rapidapi-key': process.env.RAPIDAPI_KEY! 
            }
        });
        
        if(!response.ok) {
            return res.status(response.status).json({message: 'API request failed'})
        }
        
        const data = await response.json()

        const validatedData = jobsResponseSchema.safeParse(data)

        if(!validatedData.success) return res.status(500).json({message: 'Invalid API response'})
        
        cachedJobs = validatedData.data

        res.json(validatedData.data)
    } 
    
    catch (error) {
        res.status(500).json({message: 'Something went wrong'})
    }
}



export const getJobsById = (req: Request, res: Response) => {

    if(!cachedJobs) {
        return res.status(400).json({message: 'No jobs have been cached yet'})
    }
    
    const job = cachedJobs.data.find((j => j.job_id === req.params.id))
    
    if(!job) return res.status(404).json('Job not found')
    
    res.status(200).json(job)
}

