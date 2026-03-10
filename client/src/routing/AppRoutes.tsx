

import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import SignUpPage from "../pages/SignUpPage";
import SignInPage from "../pages/SignInPage";
import NotFoundPage from "../pages/NotFoundPage";
import JobsPage from "../pages/JobsPage";
import JobPage from "../pages/JobPage";
import SavedPage from "../pages/SavedJobsPage";
import DashboardPage from "../pages/DashboardPage";
import { ProtectedRouteNotAuthenticated, ProtectedRouteAuthenticated } from "./ProtectedRoute";


type Props = {
  loading: boolean;
  setShowAllCategories: React.Dispatch<React.SetStateAction<boolean>>;
  showAllCategories: boolean;
};

const AppRoutes = ({
  loading,
  setShowAllCategories,
  showAllCategories,
}: Props) => {


  return (
    <>
    
      <Routes>
        <Route element={<ProtectedRouteNotAuthenticated/>}>
          <Route path="myjobs" element={<SavedPage />} />
          <Route path="dashboard" element={ <DashboardPage 
          jobCategories={jobCategories} 
          setShowAllCategories={setShowAllCategories}
          showAllCategories={showAllCategories}/>}/>
        </Route>

        <Route element={<ProtectedRouteAuthenticated/>}>
          <Route path="home" element={ <LandingPage />}/>
          <Route path="signup" element={<SignUpPage />} />
          <Route path="signin" element={<SignInPage/>} />
        </Route>

        <Route path="jobs" element={<JobsPage 
        loading={loading}  
        jobCategories={jobCategories}/>}/>
        <Route path="jobs/:id" element={<JobPage />}/>
        
        <Route path="*" element={<NotFoundPage/>}></Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
