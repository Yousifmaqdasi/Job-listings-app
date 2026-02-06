

import "./App.css";
import JobList from "./components/JobList";
import JobSearchBar from "./components/JobSearchBar";
import { useState, useEffect } from "react";
import type { Job } from "./types/jobType";
import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";



function App() {
  
  const [searchJob, setSearchJob] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {

      try {
        const response = await fetch("/data/jobs.data.json");

        if(!response.ok) {
          throw new Error("Could not fetch data")
        }

        const data = await response.json();
        
        setJobs(data);
        setLoading(false);
      } 
      
      catch (error) {
        console.error(error)
      }
    };
    fetchJobs();
  }, []);


  const filteredJobs = jobs.filter(
    (job) =>
      job.position.toLowerCase().includes(searchJob.toLowerCase()) ||
      job.company.toLowerCase().includes(searchJob.toLowerCase()),
  );



  return (
  
  <div className="main-container">
    
    <nav className="nav-container">
      <Link to='/'><h1 className="header-title">JOB CHASER</h1></Link>

      <ul className="link-container">
        <Link to='/jobs'>Jobs</Link>
        <Link to='/signup'>Sign up</Link>
        <Link to='/signin'>Sign in</Link>
      </ul>
    </nav>
    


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





    </Routes>

  </div>
  );
}

export default App;
