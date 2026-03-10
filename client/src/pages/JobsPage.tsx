

import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";


type Props = {
  loading: boolean;
  jobCategories: string[]
};


const JobsPage = ({ loading, jobCategories}: Props) => {

  

  return (

    <>
      {loading ? (
        <p className="loading-p">Loading jobs...</p>
      ) : (
        <>
          <JobSearchBar jobCategories={jobCategories} />
          <JobList />
        </>

      )}
    </>
  );
};

export default JobsPage;


