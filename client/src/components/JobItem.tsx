


import type { Job } from "../types/JobType";
import { Link } from "react-router";
import { Heart, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { toggleSavedJob } from "./ToggleSaveJob";
import { FetchSavedJobs } from "./FetchSavedJobs";
import { formatDistanceToNowStrict } from "date-fns";
import { useAuthStore } from "../stores/authStore";

import { useSearchParams } from "react-router";


type JobProps = {
    job: Job;
}


const JobItem = ({job}: JobProps) => {
    
    const [isLiked, setIsLiked] = useState(false)
    const date = formatDistanceToNowStrict(new Date(job.created_at * 1000), { addSuffix: true })

    const isAuthenticated = useAuthStore(state => state.isAuthenticated)

    const [searchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    

    useEffect(() => {

        if(!isAuthenticated) return 

        const loadSavedJobs = async () => {

            const data = await FetchSavedJobs()
            if(!data) return

            setIsLiked(data
                .map(job => job.jobId)
                .includes(job.slug))
        }

        loadSavedJobs()
    }, [job.slug]);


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
                    <Link className="apply-button" to={`/jobs/${job.slug}?page=${page}`}>
                    <ChevronRight/>View Details
                    </Link>
                    {isAuthenticated &&
                    <Heart onClick={() => toggleSavedJob(isLiked, {job, setIsLiked})}
                    className={`heart-job-icon ${isLiked ? "liked" : ""}`}>
                    </Heart>
                    }
                    
                </div>
                
                
            </ul>
            
        </div>
    </>
  )
}

export default JobItem