



import JobItem from "./JobItem";
import NextPrevPage from "./NextPrevPage";
import { useJobStore, useJobSearchStore } from "../stores/jobStore";





const JobList = () => {

  const jobs = useJobStore(state => state.jobs)
  const searchJob = useJobSearchStore(state => state.searchJob)
  

  const filteredJobs = jobs.filter(
    (job) => 
      job.title.toLowerCase().includes(searchJob.toLowerCase()) || 
      job.company_name.toLowerCase().includes(searchJob.toLowerCase())
  );

  return (

    <>
        {jobs.length === 0 ? <p className="no-jobs">No Jobs Available</p> : 

        <div className="card-container">
          {filteredJobs.map(job => (<JobItem key={job.slug} job={job}/>))}
          <NextPrevPage />
        </div>
        }
    </>
  )
}

export default JobList