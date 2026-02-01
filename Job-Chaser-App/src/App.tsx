


import './App.css'
import JobList from './components/JobList'
import {jobs} from './data/jobsData'

function App() {

  return (
    <>
    <h1>AVAILABLE JOBS</h1>
    
    <JobList jobs={jobs}/>
    </>
  )
}

export default App
