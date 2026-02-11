


import { SunMoon } from "lucide-react";
import type { DarkModeProps } from "../types/DarkModeType";

export const ThemeToggle = ({darkMode, setDarkMode}: DarkModeProps ) => {

  return (

    <div>
        <button className="toggle-theme-btn" onClick={() => setDarkMode(!darkMode)}>
            <SunMoon className="sun-moon-icon"/>
        </button>
    </div>

  )
}

export default ThemeToggle