


import "./App.css";
import JobList from "./components/JobList";
import JobSearchBar from "./components/JobSearchBar";
import { useState, useEffect } from "react";
import type { Job } from "./types/jobType";

function App() {
  
  const [searchJob, setSearchJob] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {

      try {
        const response = await fetch("/data/jobs.data.json");

        if(!response.ok) {
          throw new Error("Could not fetch data")
        }

        const data = await response.json();
        
        setJobs(data);
        setLoading(false);
      } 
      
      catch (error) {
        console.error(error)
      }
    };
    fetchJobs();
  }, []);


  const filteredJobs = jobs.filter(
    (job) =>
      job.position.toLowerCase().includes(searchJob.toLowerCase()) ||
      job.company.toLowerCase().includes(searchJob.toLowerCase()),
  );

  return (

    <div className="main-container">
      <h1>JOB CHASER</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <JobSearchBar setSearchJob={setSearchJob} />
          <JobList jobs={filteredJobs} />
        </>
      )}
    </div>
    
  );
}

export default App;
