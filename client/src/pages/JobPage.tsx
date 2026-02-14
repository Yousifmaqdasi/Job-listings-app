


import type { Job } from "../types/JobType";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

const JobPage = () => {

  const [job, setJob] = useState<Job>();

  const { id } = useParams();

  useEffect(() => {

    const getJobsById = async () => {
        
        try {
            const response = await fetch(`http://localhost:3000/api/jobs/${id}`);
            
            if (!response.ok) {
                throw new Error("Could not fetch job");
            }
            
            const data = await response.json();
            setJob(data);
            
            console.log(data);
        } 

        catch (error) {
            console.error(error);
        }
    };
    getJobsById();
    }, [id]);



  return (
    <>
      {job && (

        <div className="job-details-container">
            
            <div className="job-card-title job-details-title">
                {job.employer_logo && <img src={job.employer_logo} alt="logo"/> }
                <h2>{job.employer_name}</h2>
            </div>

            <div className="job-custom-hr details-hr"></div>
            
            <div className="job-page-desc">
                {job.job_description}
            </div>

            <div className="job-details-links">
                <a href={job.job_apply_link} target="_blank">Apply for this job</a>
                {job.employer_website && <a href={job.employer_website} target="_blank">Visit company website</a>}
                
            </div>

        </div>
      )}
    </>
  );
};

export default JobPage;
