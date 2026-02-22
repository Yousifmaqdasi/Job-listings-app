



import { Router } from "express";

import { 
    getApiJobs, 
    getApiJobsById
} 
from "../controllers/apiJobsController";


const jobApiRouter = Router()


// Get job
jobApiRouter
.get('/', getApiJobs)
.get('/:id', getApiJobsById)



export default jobApiRouter



