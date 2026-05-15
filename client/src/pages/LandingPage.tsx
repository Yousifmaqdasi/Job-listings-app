import { Link } from "react-router";
import landingPageSVG from "../assets/undraw_work-friends_g4mn.svg";
import searchSVG from "../assets/search.svg";
import clockSVG from "../assets/clock.svg";
import verifiedSVG from "../assets/verified.svg";
import notificationSVG from "../assets/notification.svg";
import { SearchCheck, Zap, Bell, ShieldCheck } from "lucide-react";

const LandingPage = () => {
  return (
    <div className="hero-section-container">
      <div className="hero-section-div">
        <div className="hero-section">
          <div>
            <h2>Find Your Next Opportunity Faster</h2>
            <p>
              Browse thousands of verified job listings from trusted companies.
              Simple search. Real opportunities.
            </p>
          </div>

          <div className="homepage-buttons">
            <Link to="/jobs">
              <button className="browse-button">Browse Jobs</button>
            </Link>
            <Link to="/signup">
              <button className="browse-button">Create Account</button>
            </Link>
          </div>
        </div>

        <img
          src={landingPageSVG}
          alt="landing-page-pic"
          className="landing-page-img"
        />
      </div>

      <div className="feature-item-cards">
        <div className="feature-card">
          <img src={searchSVG} alt="search icon" />
          <div className="feature-card-text">
            <h2 className="feature-card-h2">
              <SearchCheck className="feature-card-icon" />
              Smart Search
            </h2>
            <p>Find jobs fast</p>
          </div>
        </div>

        <div className="feature-card">
          <img src={clockSVG} alt="clock icon" />
          <div className="feature-card-text">
            <h2 className="feature-card-h2">
              <Zap className="feature-card-icon" />
              Fast Apply
            </h2>
            <p>Apply in seconds</p>
          </div>
        </div>

        <div className="feature-card">
          <img src={notificationSVG} alt="clock icon" />
          <div className="feature-card-text">
            <h2 className="feature-card-h2">
              <Bell className="feature-card-icon" />
              Job Alerts
            </h2>
            <p>Get notified about new jobs</p>
          </div>
        </div>

        <div className="feature-card">
          <img src={verifiedSVG} alt="guy looking at chart icon" />
          <div className="feature-card-text">
            <h2 className="feature-card-h2">
              <ShieldCheck className="feature-card-icon" />
              Verified Companies
            </h2>
            <p>Real listings only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
