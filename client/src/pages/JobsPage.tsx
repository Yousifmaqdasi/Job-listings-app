


import type { Job } from "../types/JobType";
import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";


type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
  isAuthenticated: boolean | null
  jobs: Job[]
  jobCategories: string[]
};


const JobsPage = ({ loading, setSearchJob, filteredJobs, setCurrentPage, isAuthenticated, jobs, jobCategories}: Props) => {

  return (

    <>
      {loading ? (
        <p className="loading-p">Loading jobs...</p>
      ) : (
        <>
          <JobSearchBar setSearchJob={setSearchJob} jobs={jobs} jobCategories={jobCategories} />
          <JobList 
          jobs={filteredJobs}
          setCurrentPage={setCurrentPage}
          isAuthenticated={isAuthenticated} />
        </>

      )}
    </>
  );
};

export default JobsPage;


