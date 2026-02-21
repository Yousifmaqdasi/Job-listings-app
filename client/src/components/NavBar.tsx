


import { Link } from "react-router-dom";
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
      <nav className="nav-container">

        <Link to="/">
          <h1 className="header-title">JOB CHASER</h1>
        </Link>

        <ul className="link-container">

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
            <Link to={"/profile"}>Profile</Link>
          </li>
          }

          {isAuthenticated &&
          <li>
            <Link to={"/myjobs"}>Saved Jobs</Link>
          </li>
          }
          

          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </ul>

      </nav>
    </>
  )
}

export default NavBar;
