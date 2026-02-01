



import JobItem from "./JobItem";
import type { Job } from "../types";


type JobListProps = {
    jobs: Job[]
}

const JobList = ({jobs}: JobListProps) => {
  return (

    <>
        {!jobs ? <p>No Jobs Available</p> : 

        <div className="card-container">
            {jobs.map(job => (<JobItem key={job.id} job={job}/>))}
        </div>
        }
    </>
  )
}

export default JobList