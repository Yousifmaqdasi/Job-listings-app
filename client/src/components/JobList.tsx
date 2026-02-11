



import JobItem from "./JobItem";
import type { Job } from "../types/JobType";


type JobListProps = {
  jobs: Job[]
}

const JobList = ({jobs}: JobListProps) => {
  return (

    <>
        {jobs.length === 0 ? <p className="no-jobs">No Jobs Available</p> : 

        <div className="card-container">
          {jobs.map(job => (<JobItem key={job.job_id} job={job}/>))}
        </div>
        }
    </>
  )
}

export default JobList