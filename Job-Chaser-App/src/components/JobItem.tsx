


import type { Job } from "../types/JobType"


type JobProps = {
    job: Job;
}


const JobItem = ({job}: JobProps) => {
  return (

    <>
        <div className="job-card">
            
            <div className="job-card-title">
                 <img src={job.logo} alt="logo"/>
                <h2>{job.company}</h2>
            </div>


            <ul className="job-items-ul">
                <li><span className="job-info-span">Position: </span>{job.position}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Role: </span>{job.role}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Posted At: </span>{job.postedAt}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Contract: </span>{job.contract}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Languages: </span>{job.languages.join(", ")}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Level:</span> {job.level}</li>
                <div className="job-custom-hr"></div>

                <li><span className="job-info-span">Location: </span> {job.location}</li>
                <div className="job-custom-hr"></div>
                
                {job.tools.length !== 0 && 
                <li>
                    <span className="job-info-span">Tools: </span> {job.tools.join(", ")}
                </li>
                }
            </ul>
            
        </div>
    </>
  )
}

export default JobItem