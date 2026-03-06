

import ThemeToggle from "./ThemeToggle";
import SignoutButton from "./SignoutButton";


type Props = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean | null>>
  setDropDownIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}


const DropDownMenu = ({darkMode, setDarkMode, setIsAuthenticated, setDropDownIsOpen}: Props) => {

  return (
    
    <div className="dropdown-menu">
        <ul>
            <li><ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} /></li>
            <hr className="dropdown-hr" />
            <li>
              <SignoutButton 
                setIsAuthenticated={setIsAuthenticated} 
                setDarkMode={setDarkMode} 
                setDropDownIsOpen={setDropDownIsOpen}>
              </SignoutButton>
            </li>
        </ul>
        
    </div>
  )
}

export default DropDownMenu