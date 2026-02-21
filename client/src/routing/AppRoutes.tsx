



import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import NotFoundPage from "../pages/NotFoundPage";
import JobsPage from "../pages/JobsPage";
import JobPage from "../pages/JobPage";
import ProfilePage from "../pages/ProfilePage";
import SavedPage from "../pages/SavedJobsPage";
import type { Job } from "../types/JobType";


type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setCurrentPage:  React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
  isAuthenticated: boolean
}


const AppRoutes = ({loading, setSearchJob, filteredJobs, setCurrentPage, currentPage, isAuthenticated}: Props) => {

  return (

    <>
      <Routes>
        
        <Route path="/" element={<HomePage/>}/>
  
        <Route path="jobs" element={<JobsPage 
        loading={loading} 
        setSearchJob={setSearchJob} 
        filteredJobs={filteredJobs} 
        setCurrentPage={setCurrentPage}/>}/>

        <Route path="jobs/:id" element={<JobPage currentPage={currentPage}/>}/>

        {!isAuthenticated && 
        <>
        <Route path="signup" element={<SignUpPage/>}/>
        <Route path="signin" element={<SignInPage/>}/>
        </>
        }
       
        {isAuthenticated &&
        <>
        <Route path="profile" element={<ProfilePage/>}/>
        <Route path="myjobs" element={<SavedPage/>}/>
        </>
        }
        
        <Route path="*" element={<NotFoundPage/>}></Route>

      </Routes>
    </>
  )
}

export default AppRoutes