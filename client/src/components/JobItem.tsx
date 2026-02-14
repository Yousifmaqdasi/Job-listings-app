


import type { Job } from "../types/JobType";
import { Link } from "react-router";


type JobProps = {
    job: Job;
}


const JobItem = ({job}: JobProps) => {

  return (

    <>
        <div className="job-card">
            
            <div className="job-card-title">
                {job.employer_logo && <img src={job.employer_logo} alt="logo"/> }
                <h2>{job.employer_name}</h2>
            </div>


            <ul className="job-items-ul">
                <li><span className="job-info-span">Position: </span>{job.job_title}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Posted: </span>{job.job_posted_at ? job.job_posted_at : "-" }</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Contract: </span>{job.job_employment_type ? job.job_employment_type : "Not specified"}</li>
                <div className="job-custom-hr"></div>


                <li><span className="job-info-span">Location: </span> {job.job_location}</li>
                <div className="job-custom-hr"></div>

                <Link className="apply-button" to={`/jobs/${job.job_id}`}>View Details</Link>
                
            </ul>
            
        </div>
    </>
  )
}

export default JobItem