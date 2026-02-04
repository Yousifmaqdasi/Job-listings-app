


// import './App.css'
// import JobList from './components/JobList'
// import JobSearchBar from './components/JobSearchBar'
// import { useState } from 'react'
// import {jobs} from './data/jobsData'


// function App() {

//   const [searchJob, setSearchJob] = useState("");

//   const filteredJobs = jobs.filter(job =>
//     job.position.toLowerCase().includes(searchJob.toLowerCase()) ||
//     job.company.toLowerCase().includes(searchJob.toLowerCase())
//   )

//   return (
//     <>
//     <h1>JOB CHASER</h1>

//     <JobSearchBar setSearchJob={setSearchJob}/>
//     <JobList jobs={filteredJobs}/>
//     </>
//   )
// }

// export default App



import './App.css';
import JobList from './components/JobList';
import JobSearchBar from './components/JobSearchBar';
import { useState, useEffect } from 'react';
import type { Job } from './types/jobType';


function App() {

  const [searchJob, setSearchJob] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);


  useEffect(() => {

    const fetchJobs = async () => {
      const res = await fetch("/jobs.data.json")
      const data = await res.json();

      setJobs(data)
    }

    fetchJobs()
  })


  const filteredJobs = jobs.filter(job =>
    job.position.toLowerCase().includes(searchJob.toLowerCase()) ||
    job.company.toLowerCase().includes(searchJob.toLowerCase())
  )

  
  return (
    <>
    <h1>JOB CHASER</h1>

    <JobSearchBar setSearchJob={setSearchJob}/>
    <JobList jobs={filteredJobs}/>
    </>
  )
}

export default App
