


import type { Job } from "../types/JobType";
import JobList from "../components/JobList";
import JobSearchBar from "../components/JobSearchBar";
import { useNavigate } from "react-router";
import { MoveLeft, MoveRight } from "lucide-react";

type Props = {
  loading: boolean;
  setSearchJob: React.Dispatch<React.SetStateAction<string>>;
  filteredJobs: Job[];
  setPage:  React.Dispatch<React.SetStateAction<number>>
};


const JobsPage = ({ loading, setSearchJob, filteredJobs, setPage }: Props) => {

  const navigate = useNavigate()

  const handleNextPage = () => {
    setPage(prev => {
      const newPage = prev + 1
      navigate(`/jobs?page=${newPage}`);
      return newPage
    })
  }

  const handlePreviousPage = () => {
    setPage(prev => {
      if(prev === 1) return 1
      const prevPage = prev - 1
      navigate(`/jobs?page=${prevPage}`);
      return prevPage
    })
  }

  return (

    <>
      {loading ? (
        <p className="loading-p">Loading jobs...</p>
      ) : (
        <>
          <JobSearchBar setSearchJob={setSearchJob} />
          <JobList jobs={filteredJobs} />

        <div className="prev-next-page-btns">
          <button className="page-btn" onClick={handlePreviousPage}><MoveLeft/> Previous page</button>
          <button className="page-btn" onClick={handleNextPage}>Next page <MoveRight/></button>
        </div>
          
        </>

      )}
    </>
  );
};

export default JobsPage;


