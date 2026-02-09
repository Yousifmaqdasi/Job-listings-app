


import { Routes, Route } from "react-router-dom";
import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";
import HomePage from "../pages/HomePage";
import SignUp from "../pages/SignUpPage";
import SignIn from "../pages/SignInPage";
import NotFound from "../pages/NotFoundPage";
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