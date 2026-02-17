


import type { Job } from "../types/JobType";
import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";


type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setPage: React.Dispatch<React.SetStateAction<number>>
};


const JobsPage = ({ loading, setSearchJob, filteredJobs, setPage}: Props) => {

  return (

    <>
      {loading ? (
        <p className="loading-p">Loading jobs...</p>
      ) : (
        <>
          <JobSearchBar setSearchJob={setSearchJob} />
          <JobList 
          jobs={filteredJobs}
          setPage={setPage} />
        </>

      )}
    </>
  );
};

export default JobsPage;


