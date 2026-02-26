


import { useState, useEffect } from "react"
import { FetchSavedJobs } from "../components/FetchSavedJobs"
import type { Job } from "../types/JobType"
import { Trash, Search } from "lucide-react"
import happyBirdSvg from '../assets/undraw_happy-music_na4p.svg'
import { Link } from "react-router"


type Props = {
  apiJobs: Job[]
}


const SavedPage = ({apiJobs}: Props) => {

  const [savedJobsId, setSavedJobsId] = useState<string[]>([])
  

  useEffect(() => {
    const loadSavedJobs = async () => {
      const data = await FetchSavedJobs()

      if(!data) return

      setSavedJobsId(data.map(job => job.jobId))
    }
    loadSavedJobs()
  }, [])


  const savedJobs = apiJobs.filter(job => savedJobsId.includes(job.slug))
 

  return (
    <>

    {savedJobs ? (
      
      <div className="saved-jobs-main-container">
        
        <div className="saved-jobs-title">
          <h1>Saved Jobs</h1>
          <p>View and manage your saved jobs</p>
        </div>
        
        {savedJobs.map(job => (
          
          <div key={job.slug} className="saved-job-card">
            <div>{job.title}</div>
            <div>{job.company_name}</div>
            <div>{job.location}</div>
            <div>{job.tags && job.tags}</div>
            <a href={job.url} target="_blank">Apply Now</a>
            <Trash></Trash>
          </div>
        ))}
      </div>
      ) : (
      
      <div className="no-saved-job-container">
        <img className="happy-bird-svg" src={happyBirdSvg} alt="no saved jobs svg" />
        <h1>No Jobs Here Yet</h1>

        <div className="no-job-text">
          <p>Looks like there’s nothing here right now</p>
          <p>Start exploring and save jobs you're interested in</p>
        </div>
        
        <Link to={'/jobs'} className='search-jobs-btn'>
          <Search className='search-job-icon'/>Search Jobs
        </Link>
      </div>
      
    )}

    

    </>
    
  )
}

export default SavedPage