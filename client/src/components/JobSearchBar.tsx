

import { useState } from "react";
import type { Job } from "../types/JobType";
import { Search, ChevronDown } from "lucide-react";
import { LocationDropDown, ContractTypeDropDown, IndustryDropDown } from "./FilterDropDown";

interface SearchBarProps {
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  jobs: Job[]
  jobCategories: string[]
}

const JobSearchBar = ({ setSearchJob, jobs, jobCategories }: SearchBarProps) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchJob(e.target.value);
  };

  const [locationFilterIsOpen, setLocationFilterIsOpen] = useState(false)
  const [contractFilterIsOpen, setContractFilterIsOpen] = useState(false)
  const [industryFilterIsOpen, setIndustryFilterIsOpen] = useState(false)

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
            <div onClick={() => setLocationFilterIsOpen(prev => !prev)} className="filter-item">Location <ChevronDown/></div>
            <div onClick={() => setContractFilterIsOpen(prev => !prev)} className="filter-item">Contract Type <ChevronDown/></div>
            <div onClick={() => setIndustryFilterIsOpen(prev => !prev)} className="filter-item">Industry <ChevronDown/></div>
          </div>

          {locationFilterIsOpen && <LocationDropDown jobs={jobs}/>}
          {contractFilterIsOpen && <ContractTypeDropDown jobs={jobs}/>}
          {industryFilterIsOpen && <IndustryDropDown jobCategories={jobCategories}/>}

        </div>

      </div>
    </>
  );
};

export default JobSearchBar;
