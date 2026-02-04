


import './App.css'
import JobList from './components/JobList'
import JobSearchBar from './components/JobSearchBar'
import {jobs} from './data/jobsData'
import { useState } from 'react'


function App() {

  const [searchJob, setSearchJob] = useState("");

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
