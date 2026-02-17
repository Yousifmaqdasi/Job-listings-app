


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
                <h2>{job.company_name}</h2>
            </div>

            <div className="job-custom-hr details-hr"></div>
            
            <div className="job-page-desc">
                <div dangerouslySetInnerHTML={{ __html: job.description }} />
            </div>

            <div className="job-details-links">
                <a href={job.url} target="_blank">Apply for this job</a>
            </div>

        </div>
      )}
    </>
  );
};

export default JobPage;
