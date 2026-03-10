

import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";


type Props = {
  loading: boolean;
};


const JobsPage = ({ loading}: Props) => {

  

  return (

    <>
      {loading ? (
        <p className="loading-p">Loading jobs...</p>
      ) : (
        <>
          <JobSearchBar />
          <JobList />
        </>

      )}
    </>
  );
};

export default JobsPage;


