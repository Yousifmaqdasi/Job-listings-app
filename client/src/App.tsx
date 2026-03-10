

import "./App.css";

import { useState, useEffect } from "react";
import type { Job } from "./types/JobType";
import AppRoutes from "./routing/AppRoutes";
import NavBar from "./components/NavBar";
import { useSearchParams } from "react-router-dom";
import {authenticate} from "./components/Authenticate";


function App() {

  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get("page")) || 1;
  const [currentPage, setCurrentPage] = useState<number>(pageFromUrl);
  const [searchJob, setSearchJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [jobCategories, setJobCategories] = useState<string[]>([])
  const [showAllCategories, setShowAllCategories] = useState<boolean>(false)
  
  
  useEffect(() => {
    
    authenticate({setIsAuthenticated})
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
    localStorage.setItem("darkMode", darkMode.toString())
  }, [darkMode]);


  const filteredJobs = jobs.filter(
    (job) => 
      job.title.toLowerCase().includes(searchJob.toLowerCase()) || 
      job.company_name.toLowerCase().includes(searchJob.toLowerCase())
  );
  


  useEffect(() => {
  if (window.location.pathname === "/jobs") {
    setSearchParams({ page: currentPage.toString() });
  }
}, [currentPage, setSearchParams]);


  useEffect(() => {
    const categories: string[] = []

    jobs.forEach(job => {
      job.tags?.forEach(tag => {
        if(categories.includes(tag)) return
        categories.push(tag)
      })
    })
    
    setJobCategories(showAllCategories ? categories.slice(0, 19) : categories.slice(0, 8))
  }, [jobs, showAllCategories])


  return (
  
  <div className="main-container">

    <NavBar 
    darkMode={darkMode} 
    setDarkMode={setDarkMode} 
    currentPage={currentPage}
    isAuthenticated={isAuthenticated}
    setIsAuthenticated={setIsAuthenticated}/>

    <AppRoutes 
    loading={loading} 
    setSearchJob={setSearchJob} 
    filteredJobs={filteredJobs}
    setCurrentPage={setCurrentPage}
    currentPage={currentPage}
    isAuthenticated={isAuthenticated}
    jobCategories={jobCategories}
    setShowAllCategories={setShowAllCategories}
    showAllCategories={showAllCategories}
    jobs={jobs}
    setIsAuthenticated={setIsAuthenticated}
    />

  </div>

  )
}

export default App;
