


import { NavLink } from "react-router-dom";
import { Briefcase, Settings} from "lucide-react";
import DropDownMenu from "./DropDownMenu";
import { useState } from "react";


type NavBarProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  currentPage: number;
  isAuthenticated: boolean | null;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean | null>>
}


const NavBar = ({ 
  darkMode, 
  setDarkMode, 
  currentPage, 
  isAuthenticated, 
  setIsAuthenticated}: NavBarProps) => {
    
  
  const [dropDownIsOpen, setDropDownIsOpen] = useState(false)
  

  return (

    <>
      <nav className="nav-main-container">

        <div className={isAuthenticated ? "nav-container-1" : "nav-container-not-auth"}>

          <NavLink to={isAuthenticated ? "dashboard" : "home"} className="job-chaser-title">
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

          </ul>
        </div>
        

        {isAuthenticated &&

        <div className="nav-container-2">

          <div onClick={() => setDropDownIsOpen(prev => !prev)} className="nav-div-user">
            <Settings className="settings-icon"></Settings>
            <div className="user-name-div">Settings</div>

          </div>

          {dropDownIsOpen && (
            <DropDownMenu 
            darkMode={darkMode} 
            setDarkMode={setDarkMode} 
            setIsAuthenticated={setIsAuthenticated}
            setDropDownIsOpen={setDropDownIsOpen}>
            </DropDownMenu>
          )}

        </div>
        }
      
      </nav>

      <div className="custom-title-hr"></div>
    </>
  )
}

export default NavBar;
