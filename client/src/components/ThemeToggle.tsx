


import { SunMoon } from "lucide-react";

type darkModeProps = {
    darkMode: boolean
    setDarkMode: React.Dispatch<React.SetStateAction<boolean>>
}

export const ThemeToggle = ({darkMode, setDarkMode}: darkModeProps ) => {

  return (

    <div>
        <button className="toggle-theme-btn" onClick={() => setDarkMode(!darkMode)}>
            <SunMoon className="sun-moon-icon"/>
        </button>
    </div>

  )
}

export default ThemeToggle