

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { LocationDropDown, ContractTypeDropDown, IndustryDropDown } from "./FilterDropDown";
import { useJobSearchStore } from "../stores/jobStore";
import { useJobCategoriesStore } from "../stores/jobStore";


const JobSearchBar = () => {

  const setSearchJob = useJobSearchStore(state => state.setSearchJob)
  const jobCategories = useJobCategoriesStore(state => state.jobCategories)


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchJob(e.target.value);
  };

  const [openDropDown, setOpenDropDown] = useState<string>()
  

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
            <div onClick={() => setOpenDropDown(prev => prev === "location" ? "" : "location")} className="filter-item">Location <ChevronDown/></div>
            <div onClick={() => setOpenDropDown(prev => prev === "contract" ? "" : "contract")} className="filter-item">Contract Type <ChevronDown/></div>
            <div onClick={() => setOpenDropDown(prev => prev === "industry" ? "" : "industry")} className="filter-item">Industry <ChevronDown/></div>
          </div>

          {openDropDown === "location" && <LocationDropDown />}
          {openDropDown === "contract" && <ContractTypeDropDown />}
          {openDropDown === "industry" && <IndustryDropDown jobCategories={jobCategories}/>}

        </div>

      </div>
    </>
  );
};

export default JobSearchBar;
