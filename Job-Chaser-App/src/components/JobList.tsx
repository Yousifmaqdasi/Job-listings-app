



import JobItem from "./JobItem";
import type { Job } from "../types/jobType";


type JobListProps = {
  jobs: Job[]
}

const JobList = ({jobs}: JobListProps) => {
  return (

    <>
        {jobs.length === 0 ? <p className="no-jobs">No Jobs Available</p> : 

        <div className="card-container">
          {jobs.map(job => (<JobItem key={job.id} job={job}/>))}
        </div>
        }
    </>
  )
}

export default JobList