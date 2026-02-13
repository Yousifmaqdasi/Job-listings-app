


import type { Job } from "../types/JobType"
import { useEffect, useState } from "react"
import { useParams } from "react-router"



const JobPage = () => {

    const [job, setJob] = useState<Job>()

    const { id } = useParams()

    useEffect(() => {

        const getJobsById = async () => {
            
            try {
                const response = await fetch(`http://localhost:3000/api/jobs/${id}`) 

                if(!response.ok) {
                    throw new Error('Could not fetch job')
                }

                const data = await response.json()
                setJob(data)
                console.log(data)
            } 
            
            catch (error) {
                console.error(error)
            }
        }
        getJobsById()
    }, [id])

    

  return (
    <div>
        {job?.employer_name}
        {job?.job_title}
        {job?.job_description}
    </div>
  )
}

export default JobPage