



import heroSvg from '../assets/undraw_data-at-work_3tbf.svg'
import { Search } from 'lucide-react'


const DashboardPage = () => {

  const user = localStorage.getItem('firstName')

  return (
    <>

    <div className='dashboard-hero-container'>
      <div className='hero-container'>
        <h1>Welcome, {user?.charAt(0).toUpperCase() + user?.slice(1)!}</h1>
        <p>Find and apply for your dream job with ease</p>
        <button><Search/>Search Jobs</button>
      </div>
      
      <img src={heroSvg} alt="hero-pic" className='hero-img'/>
    </div>
    
    
    </>
  )
}

export default DashboardPage