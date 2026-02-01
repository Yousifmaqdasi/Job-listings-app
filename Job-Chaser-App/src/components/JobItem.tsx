


import type { Job } from "../types"



type JobProps = {
    job: Job;
}


const JobItem = ({job}: JobProps) => {
  return (

    <>
        <div className="job-card">
            
            <div className="job-card-title">
                <h2>{job.company}</h2>
                <img src={job.logo} alt="logo" />
            </div>


            <ul className="job-items-ul">
                <li><span className="job-info-span">Position: </span>{job.position}</li>
                <li><span className="job-info-span">Role: </span>{job.role}</li>
                <li><span className="job-info-span">Posted At: </span>{job.postedAt}</li>
                <li><span className="job-info-span">Contract: </span>{job.contract}</li>
                <li><span className="job-info-span">Languages: </span>{job.languages.join(", ")}</li>
                <li><span className="job-info-span">Level:</span> {job.level}</li>
                <li><span className="job-info-span">Location: </span> {job.location}</li>
                {job.tools.length !== 0 && <li><span className="job-info-span">Tools: </span> {job.tools.join(", ")}</li>}
            </ul>



        </div>
    </>
  )
}

export default JobItem