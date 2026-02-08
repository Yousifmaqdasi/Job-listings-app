

import "./App.css";
import JobList from "./components/JobList";
import JobSearchBar from "./components/JobSearchBar";
import HomePage from "./components/HomePage";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import NotFound from "./components/NotFound";
import { useState, useEffect } from "react";
import type { Job } from "./types/JobType";
import { Routes, Route, Link } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";



function App() {
  
  const [searchJob, setSearchJob] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);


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

  

  useEffect(() => {
  document.body.className = darkMode ? "" : "light-mode";
}, [darkMode]);



  return (
  
  <div className="main-container">
    
    <nav className="nav-container">
      
      <Link to='/'>
      <h1 className="header-title">JOB CHASER</h1>
      </Link>

      <ul className="link-container">
        <li>
          <Link to='/jobs'>Jobs</Link>
        </li>
        
        <li>
          <Link to='/signup'>Sign up</Link>
        </li>

        <li>
          <Link to='/signin'>Sign in</Link>
        </li> 

        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode}/>
      </ul>
    </nav>
    

      {/* MOVE ROUTES TO A NEW FILE - Routes.tsx*/}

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
  );
}

export default App;
