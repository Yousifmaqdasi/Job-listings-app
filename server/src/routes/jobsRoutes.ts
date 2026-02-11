



import { Router } from "express";

import { 
    getJobs, 
    getJobsById, 
    createJob, 
    updateJob, 
    deleteJob } 
from "../controllers/jobsController";



const jobRouter = Router()



// Get job
jobRouter
    .get('/', getJobs)
    .get('/:id', getJobsById)


// Create job
jobRouter
    .post('/', createJob)


// Update job
jobRouter
    .put('/:id', updateJob)


// Delete job
jobRouter
    .delete('/:id', deleteJob)




export default jobRouter



