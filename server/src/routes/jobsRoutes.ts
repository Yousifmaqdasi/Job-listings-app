



import { Router } from "express";

import { 
    getJobs, 
    getJobsById
} 
from "../controllers/jobsController";


const jobRouter = Router()


// Get job
jobRouter
.get('/', getJobs)
.get('/:id', getJobsById)



export default jobRouter



