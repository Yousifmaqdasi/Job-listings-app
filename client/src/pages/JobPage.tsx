


import type { Job } from "../types/JobType";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useAuthStore } from "../stores/authStore";
import { useSearchParams } from "react-router";


const JobPage = () => {

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true)
  const { id } = useParams();
  const [jobNotFound, setJobNotFound] = useState(false)
  const navigate = useNavigate()
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  
  useEffect(() => {

    let timer: number;

    const getJobsById = async () => {
        
        try {
          setLoading(true)

            const response = await fetch(`http://localhost:3000/api/jobs/${id}?page=${page}`);

            if (!response.ok) {
              setJob(null)
              setJobNotFound(true)

              timer = setTimeout(() => {
                navigate(isAuthenticated ? '/dashboard' : '/home')
              }, 2000);
              return
          }
            
            const data = await response.json();
            setJob(data);
        } 

        catch (error) {
            console.error(error);
        }

        finally{
          setLoading(false)
        }
    };
    getJobsById();

    return () => clearTimeout(timer)

  }, [id, navigate, page, isAuthenticated]);



  return (
    <>
    {jobNotFound ? (
      <p className="job-not-found">The job you’re trying to access is currently not available. You will be redirected to the homepage</p>
      ) : loading ? (
        <p className="loading-p">Loading...</p>
      ) : (

        job &&
        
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
