import { useState, useEffect } from "react";
import { FetchSavedJobs } from "../components/FetchSavedJobs";
import { Trash2, Search, ChevronRight } from "lucide-react";
import happyBirdSvg from "../assets/undraw_happy-music_na4p.svg";
import { Link } from "react-router";
import { handleRemoveSavedJob } from "../components/ToggleSaveJob";
import { useJobStore } from "../stores/jobStore";

const SavedPage = () => {
  const [savedJobsId, setSavedJobs] = useState<string[]>([]);

  const jobs = useJobStore((state) => state.jobs);

  useEffect(() => {
    const loadSavedJobs = async () => {
      const data = await FetchSavedJobs();
      if (!data) return;

      setSavedJobs(data.map((job) => job.jobId));
    };
    loadSavedJobs();
  }, []);

  const savedJobs = jobs.filter((job) => savedJobsId.includes(job.slug));

  return (
    <>
      {savedJobs.length !== 0 ? (
        <div className="saved-jobs-main-container">
          <div className="saved-jobs-title">
            <h1>Saved Jobs</h1>
            <p>View and manage your saved jobs</p>
          </div>

          {savedJobs.map((job) => (
            <div key={job.slug} className="saved-job-card">
              <div className="saved-job-title-container">
                <div className="saved-job-title">{job.title}</div>

                <div className="company-name-location">
                  <span>{job.company_name}</span> - <span>{job.location}</span>
                </div>
              </div>

              <div className="apply-delete-container">
                <a
                  className="apply-button saved-job-apply-btn"
                  href={job.url}
                  target="_blank"
                >
                  <ChevronRight></ChevronRight> Apply Now
                </a>
                <Trash2
                  className="trash-icon"
                  onClick={async () => {
                    await handleRemoveSavedJob({ job });
                    setSavedJobs((prev) =>
                      prev.filter((savedJobs) => !savedJobs.includes(job.slug)),
                    );
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-saved-job-container">
          <img
            className="happy-bird-svg"
            src={happyBirdSvg}
            alt="no saved jobs svg"
          />
          <h1>No Jobs Here Yet</h1>

          <div className="no-job-text">
            <p>Looks like there’s nothing here right now</p>
            <p>Start exploring and save jobs you're interested in</p>
          </div>

          <Link to={"/jobs"} className="search-jobs-btn">
            <Search className="search-job-icon" />
            Search Jobs
          </Link>
        </div>
      )}
    </>
  );
};

export default SavedPage;
