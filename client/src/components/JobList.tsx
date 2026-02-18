



import JobItem from "./JobItem";
import type { Job } from "../types/JobType";
import NextPrevPage from "./NextPrevPage";


type JobListProps = {
  jobs: Job[]
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

const JobList = ({jobs, setCurrentPage}: JobListProps) => {
  return (

    <>
        {jobs.length === 0 ? <p className="no-jobs">No Jobs Available</p> : 

        <div className="card-container">
          {jobs.map(job => (<JobItem key={job.slug} job={job}/>))}
          <NextPrevPage setCurrentPage={setCurrentPage}/>
        </div>
        }
    </>
  )
}

export default JobList