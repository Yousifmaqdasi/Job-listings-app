



import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import NotFoundPage from "../pages/NotFoundPage";
import JobsPage from "../pages/JobsPage";
import JobPage from "../pages/JobPage";
import type { Job } from "../types/JobType";
import { useEffect } from "react";



type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setPage:  React.Dispatch<React.SetStateAction<number>>
}


const AppRoutes = ({loading, setSearchJob, filteredJobs, setPage}: Props) => {

  return (
    <div>
        
    <Routes>

      <Route path="/" element={<HomePage/>}/>
  
      <Route path="jobs" element={<JobsPage 
      loading={loading} 
      setSearchJob={setSearchJob} 
      filteredJobs={filteredJobs} 
      setPage={setPage}/>}/>

      <Route path="jobs/:id" element={<JobPage/>}/>

      <Route path="signup" element={<SignUpPage/>}/>

      <Route path="signin" element={<SignInPage/>}/>

      <Route path="*" element={<NotFoundPage/>}></Route>


    </Routes>
    </div>
  )
}

export default AppRoutes