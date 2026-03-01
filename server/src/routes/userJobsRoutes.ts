


import { Router } from "express";

import { 
    getJobs, 
    addJob, 
    removeJob 
} 
from "../controllers/userJobsController";

import { authenticate } from "../middleware/authMiddleware";


export const jobRouter = Router()

jobRouter.use(authenticate)

jobRouter.get("/", getJobs);
jobRouter.post("/", addJob);
jobRouter.delete("/:id", removeJob);
