



import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import NotFoundPage from "../pages/NotFoundPage";
import JobsPage from "../pages/JobsPage";
import JobPage from "../pages/JobPage";
import type { Job } from "../types/JobType";


type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setCurrentPage:  React.Dispatch<React.SetStateAction<number>>
  currentPage: number
}


const AppRoutes = ({loading, setSearchJob, filteredJobs, setCurrentPage, currentPage}: Props) => {

  return (
    <div>
        
    <Routes>

      <Route path="/" element={<HomePage/>}/>
  
      <Route path="jobs" element={<JobsPage 
      loading={loading} 
      setSearchJob={setSearchJob} 
      filteredJobs={filteredJobs} 
      setCurrentPage={setCurrentPage}/>}/>

      <Route path="jobs/:id" element={<JobPage currentPage={currentPage}/>}/>

      <Route path="signup" element={<SignUpPage/>}/>

      <Route path="signin" element={<SignInPage/>}/>

      <Route path="*" element={<NotFoundPage/>}></Route>

    </Routes>
    </div>
  )
}

export default AppRoutes