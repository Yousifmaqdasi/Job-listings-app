


import { Search, Zap, ShieldCheck } from "lucide-react"
import { useEffect, useState } from "react"
import { Link } from "react-router"
import { useLocation } from "react-router"


const HomePage = () => {

  const location = useLocation()

  const [showMessage, setShowMessage] = useState<boolean>(location.state?.success || false)
  
  useEffect(() => {
    if (showMessage) {
      const timer = setTimeout(() => {
        setShowMessage(false);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [showMessage]);



  return (
    <div className="hero-section">

      {showMessage && <p className="success-message">Your account has been created!</p>}
      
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

