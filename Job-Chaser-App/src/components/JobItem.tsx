


import type { Job } from "../types"



type JobProps = {
    job: Job;
}


const JobItem = ({job}: JobProps) => {
  return (

    <>
        <div>
            {job.company}
            {job.logo}
        </div>
    </>
  )
}

export default JobItem