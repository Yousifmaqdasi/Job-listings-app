



import JobItem from "./JobItem";
import type { Job } from "../types/JobType";
import NextPrevPage from "./NextPrevPage";


type JobListProps = {
  jobs: Job[]
  setPage: React.Dispatch<React.SetStateAction<number>>
}

const JobList = ({jobs, setPage}: JobListProps) => {
  return (

    <>
        {jobs.length === 0 ? <p className="no-jobs">No Jobs Available</p> : 

        <div className="card-container">
          {jobs.map(job => (<JobItem key={job.job_id} job={job}/>))}
          <NextPrevPage setPage={setPage}/>
        </div>
        }
    </>
  )
}

export default JobList