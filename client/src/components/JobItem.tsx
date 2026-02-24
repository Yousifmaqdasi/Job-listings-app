


import type { Job } from "../types/JobType";
import { Link } from "react-router";
import { Heart, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toggleSavedJob } from "./ToggleSaveJob";


type JobProps = {
    job: Job;
}


const JobItem = ({job}: JobProps) => {

    const [isLiked, setIsLiked] = useState(false)
    const date = new Date(job.created_at * 1000).toLocaleDateString()

  return (

    <>
    
        <div className="job-card">
            
            <div className="job-card-title">
                <h2>{job.company_name.charAt(0).toUpperCase() + job.company_name.slice(1)}</h2>
            </div>


            <ul className="job-items-ul">
                <li><span className="job-info-span">Position: </span>{job.title}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Posted: </span>{job.created_at ? date : "-" }</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Contract: </span>{job.job_types.length !== 0? job.job_types.join(", ") : "Not specified"}</li>
                <div className="job-custom-hr"></div>


                <li><span className="job-info-span">Location: </span> {job.location}</li>
                <div className="job-custom-hr"></div>


                <div className="job-apply-container">
                    <Link className="apply-button" to={`/jobs/${job.slug}`}>
                    <ChevronRight/>View Details
                    </Link>
                    <Heart className={`heart-job-icon ${isLiked ? "liked" : ""}`} 
                    onClick={() => toggleSavedJob(isLiked, {job, setIsLiked})}>
                    </Heart>
                </div>
                
                
            </ul>
            
        </div>
    </>
  )
}

export default JobItem