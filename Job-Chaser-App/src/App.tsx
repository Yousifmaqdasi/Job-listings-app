

import "./App.css";

import { useState, useEffect } from "react";
import type { Job } from "./types/JobType";
import { Link } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";
import AppRoutes from "./components/AppRoutes";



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
    

    <AppRoutes loading={loading} setSearchJob={setSearchJob} filteredJobs={filteredJobs}/>

  </div>
  );
}

export default App;
