


import { NavLink } from "react-router-dom";
import { Briefcase, ChevronDown, CircleUserRound } from "lucide-react";
import ThemeToggle from "./ThemeToggle";



type NavBarProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  currentPage: number;
  isAuthenticated: boolean;
}


const NavBar = ({ darkMode, setDarkMode, currentPage, isAuthenticated}: NavBarProps) => {
  

  return (

    <>
      <nav className="nav-main-container">

        <div className={isAuthenticated ? "nav-container-1" : "nav-container-not-auth"}>

          <NavLink to="/" className="job-chaser-title">
          <Briefcase className="briefcase-icon"></Briefcase>
          <h1 className="header-title">JOB CHASER</h1>
          </NavLink>
          
          <ul className="nav">
            <li>
              <NavLink to={`/jobs?page=${currentPage}`}>Jobs</NavLink>
            </li>
            
            {!isAuthenticated && 
            <li>
              <NavLink to="/signin">Sign in</NavLink>
            </li>
            }

            {isAuthenticated &&
            <li>
              <NavLink to={"/myjobs"}>Saved Jobs</NavLink>
            </li>
            }

            {isAuthenticated &&
            <li>
              <NavLink to={"/profile"}>Profile</NavLink>
            </li>
            }

          </ul>
        </div>
        

        {isAuthenticated &&
        <div className="nav-container-2">
          <div className="nav-div-user">
            <CircleUserRound className="user-icon"></CircleUserRound>
            <div className="user-name-div">My account</div>
            <ChevronDown className="arrow-down-icon"></ChevronDown>
          </div>
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </div>
        }
        


      </nav>

      <div className="custom-title-hr"></div>
    </>
  )
}

export default NavBar;
