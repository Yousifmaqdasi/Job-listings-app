




import { Request, Response } from "express";





export const getJobs = async (req: Request, res: Response) => {

    const response  = await fetch('https://www.arbeitnow.com/api/job-board-api');
    const data = await response.json()

    res.json(data)
}


export const getJobsById = (req: Request, res: Response) => {

}


export const createJob = (req: Request, res: Response) => {

}


export const updateJob = (req: Request, res: Response) => {

}


export const deleteJob = (req: Request, res: Response) => {

}

