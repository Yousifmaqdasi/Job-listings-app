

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
  const [jobCategories, setJobCategories] = useState<string[]>([])
  const [showAllCategories, setShowAllCategories] = useState<boolean>(false)


  useEffect(() => {
    const authenticate = async () => {

      try {
        const response = await fetch(`http://localhost:3000/api/auth/me`, {
        credentials: "include"
      })

      if (!response.ok) {
      return setIsAuthenticated(false);
      }

      const data = await response.json();
      localStorage.setItem("firstName", data.firstName);
      setIsAuthenticated(true);

      }
      catch (error) {
        setIsAuthenticated(false)
      }
    }

    authenticate()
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


  useEffect(() => {
    const categories: string[] = []

    jobs.forEach(job => {
      job.tags?.forEach(tag => {
        if(categories.includes(tag)) return
        categories.push(tag)
      })
    })
    
    setJobCategories(showAllCategories ? categories.slice(0, 30) : categories.slice(0, 15))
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
    />

  </div>

  )
}

export default App;
