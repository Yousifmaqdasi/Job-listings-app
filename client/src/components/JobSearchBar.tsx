


import { Search } from "lucide-react";
import { useJobSearchStore } from "../stores/jobStore";

const JobSearchBar = () => {

  const setSearchJob = useJobSearchStore(state => state.setSearchJob)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchJob(e.target.value);
  };

  return (
    <>
      <div>
        <div className="job-search-title">
          <h1>Find Your Next Opportunity</h1>
          <p>Search thousands of jobs easily </p>
        </div>

        <div className="search-field-container">
          <div className="job-input">
            <input onChange={handleInputChange} type="text"placeholder="Enter job title or company name"/>
            <p className="search-bar-search">Search <Search className="search-bar-icon"/></p>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobSearchBar;
