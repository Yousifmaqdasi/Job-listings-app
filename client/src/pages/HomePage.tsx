


import { Search, Zap, ShieldCheck } from "lucide-react"
import { Link } from "react-router"


const HomePage = () => {

  return (
    <div className="hero-section">

        <div className="hero-section-text">
            <h2>Find Your Next Opportunity Faster</h2>
            <p>Browse thousands of verified job listings from trusted companies. Simple search. Real opportunities.</p>
        </div>

        <div className="homepage-buttons">
            <Link to='/jobs'><button className="browse-button">Browse Jobs</button></Link>
            <Link to='/signup'><button className="browse-button">Create Account</button></Link>
        </div>
        
        <div className="feature-item"><Search/> Smart Search — Find jobs fast</div>
        <div className="feature-item"><Zap/> Fast Apply — Apply in seconds</div>
        <div className="feature-item"><ShieldCheck/> Verified Companies — Real listings only</div>

    </div>
  )
}

export default HomePage

