


// import { Routes, Route } from "react-router-dom";
// import LandingPage from "../pages/LandingPage";
// import SignUpPage from "../pages/SignUpPage";
// import SignInPage from "../pages/SignInPage";
// import NotFoundPage from "../pages/NotFoundPage";
// import JobsPage from "../pages/JobsPage";
// import JobPage from "../pages/JobPage";
// import SavedPage from "../pages/SavedJobsPage";
// import DashboardPage from "../pages/DashboardPage";
// import type { Job } from "../types/JobType";

// type Props = {
//   loading: boolean;
//   setSearchJob: React.Dispatch<React.SetStateAction<string>>;
//   filteredJobs: Job[];
//   setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
//   currentPage: number;
//   isAuthenticated: boolean;
//   jobCategories: string[];
//   setShowAllCategories: React.Dispatch<React.SetStateAction<boolean>>;
//   showAllCategories: boolean;
//   jobs: Job[]
// };

// const AppRoutes = ({
//   loading,
//   setSearchJob,
//   filteredJobs,
//   setCurrentPage,
//   currentPage,
//   isAuthenticated,
//   jobCategories,
//   setShowAllCategories,
//   showAllCategories,
//   jobs
// }: Props) => {
//   return (
//     <>
    
//       <Routes>

//         <Route
//           path="/"
//           element={
//             isAuthenticated ? (
//               <DashboardPage
//                 jobCategories={jobCategories}
//                 setShowAllCategories={setShowAllCategories}
//                 showAllCategories={showAllCategories}
//               />
//             ) : (
//               <LandingPage />
//             )
//           }
//         />

//         <Route
//           path="jobs"
//           element={
//             <JobsPage
//               loading={loading}
//               setSearchJob={setSearchJob}
//               filteredJobs={filteredJobs}
//               setCurrentPage={setCurrentPage}
//               isAuthenticated={isAuthenticated}
//             />
//           }
//         />

//         <Route
//           path="jobs/:id"
//           element={<JobPage currentPage={currentPage} />}
//         />

//         {!isAuthenticated && (
//           <>
//             <Route path="signup" element={<SignUpPage />} />
//             <Route path="signin" element={<SignInPage />} />
//           </>
//         )}

//         {isAuthenticated && (
//           <>
//             <Route path="myjobs" element={<SavedPage apiJobs={jobs} />} />
//           </>
//         )}

//         <Route path="*" element={<NotFoundPage />}></Route>
        
//       </Routes>
//     </>
//   );
// };

// export default AppRoutes;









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
import ProtectedRoute from "./ProtectedRoute";


type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  currentPage: number;
  isAuthenticated: boolean;
  jobCategories: string[];
  setShowAllCategories: React.Dispatch<React.SetStateAction<boolean>>;
  showAllCategories: boolean;
  jobs: Job[]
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
  jobs
}: Props) => {
  return (
    <>
    
      <Routes>

        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated}/>}>
          <Route path="myjobs" element={<SavedPage apiJobs={jobs} />} />
        </Route>

        <Route path="/" element={isAuthenticated ? 
          <DashboardPage jobCategories={jobCategories} setShowAllCategories={setShowAllCategories}showAllCategories={showAllCategories}/> : 
          <LandingPage />}>
        </Route>
        
        <Route path="jobs" element={<JobsPage loading={loading} setSearchJob={setSearchJob} filteredJobs={filteredJobs} setCurrentPage={setCurrentPage} isAuthenticated={isAuthenticated}/>}/>
        <Route path="jobs/:id" element={<JobPage currentPage={currentPage} />}/>
        <Route path="signup" element={<SignUpPage />} />
        <Route path="signin" element={<SignInPage />} />

        <Route path="*" element={<NotFoundPage />}></Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
