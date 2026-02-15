

import "./App.css";

import { useState, useEffect } from "react";
import type { Job } from "./types/JobType";
import AppRoutes from "./routing/AppRoutes";
import NavBar from "./components/NavBar";


function App() {
  
  const [searchJob, setSearchJob] = useState("");
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [backendJobsData, setBackendJobsData] = useState<Job[]>([]);
  // const [currentPage, setCurrentPage] = useState<number>(1) THIS IS FOR PAGINATION LATER



  useEffect(() => {
    const fetchJobs = async () => {

      try {
        const response = await fetch(`http://localhost:3000/api/jobs`)

        if(!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }

        const data = await response.json()
        setBackendJobsData(data.data)
      } 
      
      catch (error) {
        console.error(error)
      }

      finally{
        setLoading(false)
      }
    }
    fetchJobs()
  },[])
  

  
  useEffect(() => {
    document.body.className = darkMode ? "" : "light-mode";
  }, [darkMode]);


  
  const filteredJobs = backendJobsData.filter(
    (job) => 
      job.job_title.toLowerCase().includes(searchJob.toLowerCase()) || 
      job.employer_name.toLowerCase().includes(searchJob.toLowerCase())
  );

  
  
  return (
  
  <div className="main-container">

    <NavBar darkMode={darkMode} setDarkMode={setDarkMode}/>

    <AppRoutes 
    loading={loading} 
    setSearchJob={setSearchJob} 
    filteredJobs={filteredJobs}/>

  </div>

  )
}

export default App;
