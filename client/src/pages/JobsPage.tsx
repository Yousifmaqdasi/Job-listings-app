


import type { Job } from "../types/JobType";
import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";


type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
};


const JobsPage = ({ loading, setSearchJob, filteredJobs, setCurrentPage}: Props) => {

  return (

    <>
      {loading ? (
        <p className="loading-p">Loading jobs...</p>
      ) : (
        <>
          <JobSearchBar setSearchJob={setSearchJob} />
          <JobList 
          jobs={filteredJobs}
          setCurrentPage={setCurrentPage} />
        </>

      )}
    </>
  );
};

export default JobsPage;


