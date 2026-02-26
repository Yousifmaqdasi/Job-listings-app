


import { useState, useEffect } from "react"
import { FetchSavedJobs } from "../components/FetchSavedJobs"
import type { Job } from "../types/JobType"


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


  const filteredSavedJobs = apiJobs.filter(job => savedJobsId.includes(job.slug))

  useEffect(() => {
    console.log(filteredSavedJobs)
  })




  return (
    <>
      {filteredSavedJobs.map(job => (

        <div>
          
        </div>
      
      ))}
    </>
  )
}

export default SavedPage