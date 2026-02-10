

import "./App.css";

import { useState, useEffect } from "react";
import type { Job } from "./types/JobType";
import AppRoutes from "./routing/AppRoutes";
import NavBar from "./components/NavBar";


function App() {
  
  const [searchJob, setSearchJob] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [backendData, setBackendData] = useState([{}])


  // API TO USE LATER IN BACKEND
  // const API_URL = 'https://www.arbeitnow.com/api/job-board-api'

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
  
  
  useEffect(() => {
    document.body.className = darkMode ? "" : "light-mode";
  }, [darkMode]);



  const filteredJobs = jobs.filter(
    (job) =>
      job.position.toLowerCase().includes(searchJob.toLowerCase()) ||
      job.company.toLowerCase().includes(searchJob.toLowerCase()),
  );

  
  return (
  
  <div className="main-container">

    <NavBar darkMode={darkMode} setDarkMode={setDarkMode}/>
    <AppRoutes loading={loading} setSearchJob={setSearchJob} filteredJobs={filteredJobs}/>

  </div>

  )
}

export default App;
