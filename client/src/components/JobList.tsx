import JobItem from "./JobItem";
import NextPrevPage from "./NextPrevPage";
import {
  useJobStore,
  useJobSearchStore,
  useJobFilters,
} from "../stores/jobStore";

const JobList = () => {
  const jobs = useJobStore((state) => state.jobs);
  const searchJob = useJobSearchStore((state) => state.searchJob);
  const location = useJobFilters((state) => state.location);
  const contract = useJobFilters((state) => state.contract);
  const category = useJobFilters((state) => state.category);

  const searchedJob = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchJob.toLowerCase()) ||
      job.company_name.toLowerCase().includes(searchJob.toLowerCase()),
  );

  const appliedFilters = searchedJob.filter(
    (job) =>
      (!location || job.location === location) &&
      (!contract || job.job_types?.[0] === contract) &&
      (!category || job.tags?.[0] === category),
  );

  return (
    <>
      {appliedFilters.length === 0 ? (
        <div className="no-jobs-div">
          <p className="no-jobs">No Jobs Available</p>
          <NextPrevPage />
        </div>
      ) : (
        <div className="card-container">
          {appliedFilters.map((job) => (
            <JobItem key={job.slug} job={job} />
          ))}
          <NextPrevPage />
        </div>
      )}
    </>
  );
};

export default JobList;
