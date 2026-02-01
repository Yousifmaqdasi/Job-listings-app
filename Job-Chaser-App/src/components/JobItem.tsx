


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
                <li><span className="job-info-span">Job Position:</span> {job.position}</li>
                <li><span className="job-info-span">Job Role:</span>{job.role}</li>
                <li><span className="job-info-span"></span>{job.postedAt}</li>
                <li><span className="job-info-span"></span>{job.contract}</li>
                <li><span className="job-info-span"></span>{job.languages}</li>
                <li><span className="job-info-span"></span>{job.level}</li>
                <li><span className="job-info-span"></span>{job.location}</li>
                <li><span className="job-info-span"></span>{job.tools}</li>
            </ul>



        </div>
    </>
  )
}

export default JobItem