import { NavLink } from "react-router-dom";
import { Briefcase, Settings } from "lucide-react";
import DropDownMenu from "./DropDownMenu";
import { useState } from "react";
import { useAuthStore } from "../stores/authStore";
import { useSearchParams } from "react-router-dom";

const NavBar = () => {
  const [dropDownIsOpen, setDropDownIsOpen] = useState(false);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 1);

  return (
    <>
      <nav className="nav-main-container">
        <div
          className={
            isAuthenticated ? "nav-container-1" : "nav-container-not-auth"
          }
        >
          <NavLink
            to={isAuthenticated ? "dashboard" : "home"}
            className="job-chaser-title"
          >
            <Briefcase className="briefcase-icon"></Briefcase>
            <h1 className="header-title">JOB CHASER</h1>
          </NavLink>

          <ul className="nav">
            <li>
              <NavLink to={`/jobs?page=${page}`}>Jobs</NavLink>
            </li>

            {!isAuthenticated && (
              <li>
                <NavLink to="/signin">Sign in</NavLink>
              </li>
            )}

            {isAuthenticated && (
              <li>
                <NavLink to={"/myjobs"}>Saved Jobs</NavLink>
              </li>
            )}
          </ul>
        </div>

        {isAuthenticated && (
          <div className="nav-container-2">
            <div
              onClick={() => setDropDownIsOpen((prev) => !prev)}
              className="nav-div-user"
            >
              <Settings className="settings-icon"></Settings>
              <div className="user-name-div">Settings</div>
            </div>

            {dropDownIsOpen && (
              <DropDownMenu
                setDropDownIsOpen={setDropDownIsOpen}
              ></DropDownMenu>
            )}
          </div>
        )}
      </nav>

      <div className="custom-title-hr"></div>
    </>
  );
};

export default NavBar;
