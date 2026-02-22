

import "./App.css";

import { useState, useEffect } from "react";
import type { Job } from "./types/JobType";
import AppRoutes from "./routing/AppRoutes";
import NavBar from "./components/NavBar";
import { useSearchParams } from "react-router-dom";


function App() {

  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState<number>(pageFromUrl);
  const [searchJob, setSearchJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false)


  useEffect(() => {
    const token = localStorage.getItem("token")

    if(token) {
      setIsAuthenticated(true)
    }

  }, [])


  useEffect(() => {
    const fetchJobs = async () => {

      try {
        setLoading(true)

        const response = await fetch(`http://localhost:3000/api/jobs?page=${currentPage}`)

        if(!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }

        const data = await response.json()
        setJobs(data.data)
      } 
      
      catch (error) {
        console.error(error)
      }

      finally{
        setLoading(false)
      }
    }
    fetchJobs()
  },[currentPage])
  

  useEffect(() => {
    document.body.className = darkMode ? "" : "light-mode";
  }, [darkMode]);


  const filteredJobs = jobs.filter(
    (job) => 
      job.title.toLowerCase().includes(searchJob.toLowerCase()) || 
      job.company_name.toLowerCase().includes(searchJob.toLowerCase())
  );

  useEffect(() => {
  setSearchParams({ page: currentPage.toString() });
}, [currentPage]);
  
  
  return (
  
  <div className="main-container">

    <NavBar 
    darkMode={darkMode} 
    setDarkMode={setDarkMode} 
    currentPage={currentPage}
    isAuthenticated={isAuthenticated}/>

    <AppRoutes 
    loading={loading} 
    setSearchJob={setSearchJob} 
    filteredJobs={filteredJobs}
    setCurrentPage={setCurrentPage}
    currentPage={currentPage}
    isAuthenticated={isAuthenticated}/>

  </div>

  )
}

export default App;
