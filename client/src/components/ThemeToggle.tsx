import { Lightbulb } from "lucide-react";
import { useThemeStore } from "../stores/themeStore";

export const ThemeToggle = () => {
  const darkMode = useThemeStore((state) => state.darkMode);
  const setDarkMode = useThemeStore((state) => state.setDarkMode);

  return (
    <div>
      <button
        className="toggle-theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? (
          <>
            Light Mode <Lightbulb className="lightbulb-icon" />{" "}
          </>
        ) : (
          <>
            Dark Mode <Lightbulb className="lightbulb-icon" />
          </>
        )}
      </button>
    </div>
  );
};

export default ThemeToggle;
