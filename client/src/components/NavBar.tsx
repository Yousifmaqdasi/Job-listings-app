


import { Link } from "react-router-dom";
import { Briefcase, ChevronDown, CircleUserRound } from "lucide-react";
import ThemeToggle from "./ThemeToggle";



type NavBarProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  currentPage: number;
  isAuthenticated: boolean;
}


const NavBar = ({ darkMode, setDarkMode, currentPage, isAuthenticated}: NavBarProps) => {

  const user = localStorage.getItem('firstName')

  return (

    <>
      <nav className="nav-main-container">

        <div className="nav-container-1">

          <Link to="/" className="job-chaser-title">
          <Briefcase className="briefcase-icon"></Briefcase>
          <h1 className="header-title">JOB CHASER</h1>
          </Link>
          
          <ul>
            <li>
              <Link to={`/jobs?page=${currentPage}`}>Jobs</Link>
            </li>
            
            {!isAuthenticated && 
            <li>
              <Link to="/signin">Sign in</Link>
            </li>
            }

            {isAuthenticated &&
            <li>
              <Link to={"/myjobs"}>Saved Jobs</Link>
            </li>
            }

            {isAuthenticated &&
            <li>
              <Link to={"/profile"}>Profile</Link>
            </li>
            }

          </ul>
        </div>
        

        <div className="nav-container-2">
          <div className="nav-div-user">
            <CircleUserRound className="user-icon"></CircleUserRound>
            {user &&<div className="user-name-div">{user?.charAt(0).toUpperCase() + user?.slice(1)}</div>}
            <ChevronDown className="arrow-down-icon"></ChevronDown>
          </div>
          
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>


      </nav>

      <div className="custom-title-hr"></div>
    </>
  )
}

export default NavBar;
