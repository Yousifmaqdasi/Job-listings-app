

import ThemeToggle from "./ThemeToggle";
import SignoutButton from "./SignoutButton";


type Props = {
  setDropDownIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}


const DropDownMenu = ({ setDropDownIsOpen}: Props) => {

  return (
    
    <div className="dropdown-menu">
        <ul>
            <li><ThemeToggle /></li>
            <hr className="dropdown-hr" />
            <li>
              <SignoutButton 
                setDropDownIsOpen={setDropDownIsOpen}>
              </SignoutButton>
            </li>
        </ul>
        
    </div>
  )
}

export default DropDownMenu