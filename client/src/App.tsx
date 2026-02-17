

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
  const [page, setPage] = useState<number>(1)


  useEffect(() => {
    const fetchJobs = async () => {

      try {
        setLoading(true)

        const response = await fetch(`http://localhost:3000/api/jobs?page=${page}`)

        if(!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }

        const data = await response.json()
        console.log(data.data)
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
  },[page])
  

  
  useEffect(() => {
    document.body.className = darkMode ? "" : "light-mode";
  }, [darkMode]);


  
  const filteredJobs = backendJobsData.filter(
    (job) => 
      job.title.toLowerCase().includes(searchJob.toLowerCase()) || 
      job.company_name.toLowerCase().includes(searchJob.toLowerCase())
  );

  
  
  return (
  
  <div className="main-container">

    <NavBar darkMode={darkMode} setDarkMode={setDarkMode} currentPage={page}/>

    <AppRoutes 
    loading={loading} 
    setSearchJob={setSearchJob} 
    filteredJobs={filteredJobs}
    setPage={setPage}/>

  </div>

  )
}

export default App;
