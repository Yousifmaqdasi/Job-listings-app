

import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";
import FilterSettings from "../components/FilterSettings";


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
          <FilterSettings/>
          <JobList />
        </>

      )}
    </>
  );
};

export default JobsPage;


