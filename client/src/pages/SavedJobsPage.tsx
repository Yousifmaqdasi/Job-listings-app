


import { useState, useEffect } from "react"
import { FetchSavedJobs } from "../components/FetchSavedJobs"



const SavedPage = () => {

  const [savedUserJobs, setSavedUserJobs] = useState<string[]>([])


  useEffect(() => {
    const loadSavedJobs = async () => {
      const data = await FetchSavedJobs()

      if(!data) return

      setSavedUserJobs(data.map(job => job.jobId))
    }
    loadSavedJobs()
  }, [])

  return (
    <div>
      {savedUserJobs.map(job => (
        <div key={job}>{job}</div>
      ))}
    </div>
  )
}

export default SavedPage