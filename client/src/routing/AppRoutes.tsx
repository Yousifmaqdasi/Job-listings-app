

import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import NotFoundPage from "../pages/NotFoundPage";
import JobsPage from "../pages/JobsPage";
import JobPage from "../pages/JobPage";
import SavedPage from "../pages/SavedJobsPage";
import DashboardPage from "../pages/DashboardPage";
import type { Job } from "../types/JobType";
import { ProtectedRouteNotAuthenticated, ProtectedRouteAuthenticated } from "./ProtectedRoute";


type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
  isAuthenticated: boolean | null;
  jobCategories: string[];
  setShowAllCategories: React.Dispatch<React.SetStateAction<boolean>>;
  showAllCategories: boolean;
  jobs: Job[]
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean | null>>
};

const AppRoutes = ({
  loading,
  setSearchJob,
  filteredJobs,
  setCurrentPage,
  currentPage,
  isAuthenticated,
  jobCategories,
  setShowAllCategories,
  showAllCategories,
  jobs,
  setIsAuthenticated
}: Props) => {
  return (
    <>
    
      <Routes>
        <Route element={<ProtectedRouteNotAuthenticated isAuthenticated={isAuthenticated}/>}>
          <Route path="myjobs" element={<SavedPage apiJobs={jobs} />} />
          <Route path="dashboard" element={ <DashboardPage 
          jobCategories={jobCategories} 
          setShowAllCategories={setShowAllCategories}
          showAllCategories={showAllCategories}/>}/>
        </Route>

        <Route element={<ProtectedRouteAuthenticated isAuthenticated={isAuthenticated}/>}>
          <Route path="home" element={ <LandingPage />}/>
          <Route path="signup" element={<SignUpPage setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="signin" element={<SignInPage setIsAuthenticated={setIsAuthenticated}/>} />
        </Route>

        <Route path="jobs" element={<JobsPage 
        loading={loading} 
        setSearchJob={setSearchJob} 
        filteredJobs={filteredJobs} 
        setCurrentPage={setCurrentPage} 
        isAuthenticated={isAuthenticated}
        jobs={jobs}
        jobCategories={jobCategories}/>}/>
        <Route path="jobs/:id" element={<JobPage currentPage={currentPage} />}/>
        
        <Route path="*" element={<NotFoundPage isAuthenticated={isAuthenticated} />}></Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
