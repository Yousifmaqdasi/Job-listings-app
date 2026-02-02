


import './App.css'
import JobList from './components/JobList'
import JobSearchBar from './components/JobSearchBar'
import {jobs} from './data/jobsData'

function App() {

  return (
    <>
    <h1>JOB CHASER</h1>

    <JobSearchBar/>
    <JobList jobs={jobs}/>
    </>
  )
}

export default App
