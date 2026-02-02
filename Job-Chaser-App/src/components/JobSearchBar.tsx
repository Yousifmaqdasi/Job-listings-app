



import { useState } from "react";
import { jobs } from '../data/jobsData'


const JobSearchBar = () => {

const [searchJob, setSearchJob] = useState();


  return (
    <div className="job-input">
        <input type="text" placeholder="Enter job title or company name" />
    </div>
  )
}

export default JobSearchBar