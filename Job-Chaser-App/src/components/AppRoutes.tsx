


import { Routes, Route } from "react-router-dom";
import JobList from "./JobList";
import JobSearchBar from "./JobSearchBar";
import HomePage from "./HomePage";
import SignUp from "./SignUp";
import SignIn from "./SignIn";
import NotFound from "./NotFound";
import type { Job } from "../types/JobType";


type Props = {
    loading: boolean;
    setSearchJob: React.Dispatch<React.SetStateAction<string>>;
    filteredJobs: Job[]
}


const AppRoutes = ({loading, setSearchJob, filteredJobs}: Props) => {

  return (
    <div>
        
    <Routes>

      <Route path="/" element={<HomePage/>}/>
  
      <Route
      path="jobs"
      element={
        loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <JobSearchBar setSearchJob={setSearchJob} />
            <JobList jobs={filteredJobs} />
          </>
        )
      }
      />

      <Route path="signup" element={<SignUp/>}/>

      <Route path="signin" element={<SignIn/>}/>

      <Route path="*" element={<NotFound/>}></Route>


    </Routes>
    </div>
  )
}

export default AppRoutes