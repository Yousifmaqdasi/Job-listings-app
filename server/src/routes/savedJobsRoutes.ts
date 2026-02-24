



import { Router } from "express";

import { 
    getJobs, 
    getJobsById, 
    addJob, 
    replaceJob, 
    updateJobFields, 
    removeJob 
} 
from "../controllers/savedJobsController";



const jobRouter = Router()


jobRouter.get("/", getJobs);
jobRouter.get("/:id", getJobsById);
jobRouter.post("/", addJob);
jobRouter.put("/:id", replaceJob);
jobRouter.patch("/:id", updateJobFields);
jobRouter.delete("/:id", removeJob);
