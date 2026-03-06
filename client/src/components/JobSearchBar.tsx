


import { Search, ChevronDown } from "lucide-react";

interface SearchBarProps {
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
}

const JobSearchBar = ({ setSearchJob }: SearchBarProps) => {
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

          <div className="filter-settings">
            <div>Location <ChevronDown/></div>
            <div>Contract Type <ChevronDown/></div>
            <div>Industry <ChevronDown/></div>
            <div>Sort By Date <ChevronDown/></div>
          </div>
        </div>

      </div>
    </>
  );
};

export default JobSearchBar;
