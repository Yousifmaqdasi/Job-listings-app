

import "./App.css";

import { useState, useEffect } from "react";
import AppRoutes from "./routing/AppRoutes";
import NavBar from "./components/NavBar";
import { useSearchParams } from "react-router-dom";
import {authenticate} from "./components/Authenticate";
import { useThemeStore } from "./stores/themeStore";
import { useJobStore } from "./stores/jobStore";
import { usePageStore } from "./stores/pageStore";
import { useJobCategoriesStore } from "./stores/jobStore";


function App() {

  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = Number(searchParams.get("page")) || 1;
  const [loading, setLoading] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState<boolean>(false)

  const jobs = useJobStore(state => state.jobs)
  const setJobs = useJobStore(state => state.setJobs)
  const darkMode = useThemeStore(state => state.darkMode)
  const currentPage = usePageStore(state => state.currentPage)
  const setCurrentPage = usePageStore(state => state.setCurrentPage)
  const jobCategories = useJobCategoriesStore(state => state.jobCategories)
  const setJobCategories = useJobCategoriesStore(state => state.setJobCategories)

  
  useEffect(() => {
    authenticate()
  }, [])
  
  
  useEffect(() => {
    setCurrentPage(pageFromUrl);
  }, [pageFromUrl, setCurrentPage]);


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

    <NavBar />

    <AppRoutes 
    loading={loading} 
    setShowAllCategories={setShowAllCategories}
    showAllCategories={showAllCategories}
    />

  </div>

  )
}

export default App;
