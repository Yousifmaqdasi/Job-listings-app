


import type { DarkModeProps } from "../types/DarkModeType";
import { Lightbulb } from "lucide-react";

export const ThemeToggle = ({darkMode, setDarkMode}: DarkModeProps ) => {

  return (

    <div>
        <button className="toggle-theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <>Light Mode <Lightbulb className="lightbulb-icon"/> </> : <>Dark Mode <Lightbulb className="lightbulb-icon"/></>}
        </button>
    </div>

  )
}

export default ThemeToggle