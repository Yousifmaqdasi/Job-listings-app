



import { Link } from 'react-router'
import heroSvg from '../assets/undraw_data-at-work_3tbf.svg'
import { Search } from 'lucide-react'
import { JobCategories } from '../components/JobCategories'


type Props = {
  jobCategories: string[]
  setShowAllCategories:  React.Dispatch<React.SetStateAction<boolean>>;
  showAllCategories: boolean;
}


const DashboardPage = ({jobCategories, setShowAllCategories, showAllCategories}: Props) => {

  const user = localStorage.getItem('firstName') || "User"

  return (
    <>
    <div className='dashboard-main-container'>

      <div className='dashboard-hero-container'>

        <div className='hero-container'>
          <h1>Welcome, {user?.charAt(0).toUpperCase() + user?.slice(1)!}</h1>
          <p>Find and apply for your dream job with ease</p>

          <Link to={'/jobs'} className='search-jobs-btn'>
            <Search className='search-job-icon'/>Search Jobs
          </Link>
        </div>
        
        <img src={heroSvg} alt="hero-pic" className='hero-img'/>
      </div>

      <JobCategories 
      jobCategories={jobCategories} 
      setShowAllCategories={setShowAllCategories} 
      showAllCategories={showAllCategories}/>

    </div>
    </>
  )
}

export default DashboardPage