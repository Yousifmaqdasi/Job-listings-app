



import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import NotFoundPage from "../pages/NotFoundPage";
import type { Job } from "../types/JobType";
import JobsPage from "../pages/JobsPage";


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
  
      <Route path="jobs" element={<JobsPage loading={loading} setSearchJob={setSearchJob} filteredJobs={filteredJobs}/>}/>

      <Route path="signup" element={<SignUpPage/>}/>

      <Route path="signin" element={<SignInPage/>}/>

      <Route path="*" element={<NotFoundPage/>}></Route>


    </Routes>
    </div>
  )
}

export default AppRoutes