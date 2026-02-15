


import type { Job } from "../types/JobType";
import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";

type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
};

const JobsPage = ({ loading, setSearchJob, filteredJobs }: Props) => {

  return (

    <div>
      {loading ? (
        <p className="loading-p">Loading jobs...</p>
      ) : (
        <>
          <JobSearchBar setSearchJob={setSearchJob} />
          <JobList jobs={filteredJobs} />
        </>

      )}
    </div>
  );
};

export default JobsPage;


