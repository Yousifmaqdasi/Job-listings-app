



import { Link } from 'react-router'
import heroSvg from '../assets/undraw_data-at-work_3tbf.svg'
import { Search } from 'lucide-react'
import { JobCategories } from '../components/JobCategories'


type Props = {
  jobCategories: string[]
}


const DashboardPage = ({jobCategories}: Props) => {

  const user = localStorage.getItem('firstName')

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

      <JobCategories jobCategories={jobCategories}/>

    </div>

   

    </>
  )
}

export default DashboardPage