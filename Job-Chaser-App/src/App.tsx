


import './App.css'
import JobList from './components/JobList'
import {jobs} from '../../data'

function App() {

  return (
    <>
    <h1>JOB CHASER</h1>
    
    <JobList jobs={jobs}/>
    </>
  )
}

export default App
