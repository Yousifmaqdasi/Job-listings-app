


import type { Job } from "../types/JobType";
import { Link } from "react-router";
import JobPage from "../pages/JobPage";


type JobProps = {
    job: Job;
}


const JobItem = ({job}: JobProps) => {
  return (

    <>
        <div className="job-card">
            
            <div className="job-card-title">
                 <img src={job.employer_logo} alt="logo"/>
                <h2>{job.employer_name}</h2>
            </div>


            <ul className="job-items-ul">
                <li><span className="job-info-span">Position: </span>{job.job_title}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Posted: </span>{job.job_posted_at}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Contract: </span>{job.job_employment_type}</li>
                <div className="job-custom-hr"></div>


                <li><span className="job-info-span">Location: </span> {job.job_location}</li>
                <div className="job-custom-hr"></div>

                <Link className="apply-button" to={`/jobs/${job.job_id}`}>Apply</Link>
                
            </ul>
            
        </div>
    </>
  )
}

export default JobItem