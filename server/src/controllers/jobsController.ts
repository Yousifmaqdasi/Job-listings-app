


let cachedJobs: any


import { Request, Response } from "express";
import id from "zod/v4/locales/id.js";


export const getJobs = async (req: Request, res: Response) => {

    if(cachedJobs) {
        return res.json(cachedJobs)
    }

    try {
        const response  = await fetch("https://jsearch.p.rapidapi.com/search?query=developer%20jobs%20in%20chicago&page=1&num_pages=3&country=us&date_posted=all", {
        headers: {
            'x-rapidapi-host': 'jsearch.p.rapidapi.com',
            'x-rapidapi-key': process.env.RAPIDAPI_KEY! 
        }
    });

        if(!response.ok) {
            return res.status(response.status).json({message: 'API request failed'})
        }
    
    const data = await response.json()

    cachedJobs = data

    res.json(data)
    } 
    
    catch (error) {
        res.status(500).json({message: 'Something went wrong'})
    }
}



export const getJobsById = (req: Request, res: Response) => {

    if(!cachedJobs) {
        return res.status(400).json({message: 'No jobs have been cached yet'})
    }
    
    const job = cachedJobs.data.find((j: any) => j.job_id === req.params.id)
    
    if(!job) return res.status(404).json('Job not found')
    
    res.status(200).json(job)
}


export const createJob = async (req: Request, res: Response) => {

}


export const updateJob = async (req: Request, res: Response) => {

}


export const deleteJob = async (req: Request, res: Response) => {

}



