


import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

type AppLinkProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

const AppLinks = ({ darkMode, setDarkMode }: AppLinkProps) => {
  return (

    <>
      <nav className="nav-container">

        <Link to="/">
          <h1 className="header-title">JOB CHASER</h1>
        </Link>

        <ul className="link-container">
          <li>
            <Link to="/jobs">Jobs</Link>
          </li>

          <li>
            <Link to="/signup">Sign up</Link>
          </li>

          <li>
            <Link to="/signin">Sign in</Link>
          </li>

          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
        </ul>

      </nav>
    </>
  )
}

export default AppLinks;
