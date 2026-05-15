import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";
import { useAuthStore } from "../stores/authStore";
import { useThemeStore } from "../stores/themeStore";

type Props = {
  setDropDownIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const SignoutButton = ({ setDropDownIsOpen }: Props) => {
  const navigate = useNavigate();

  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);
  const setDarkMode = useThemeStore((state) => state.setDarkMode);

  const handleSignOutButton = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Could not logout");
      }

      localStorage.removeItem("firstName");
      setIsAuthenticated(false);
      setDarkMode(false);
      setDropDownIsOpen(false);
      navigate("/home");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <button className="sign-out-btn" onClick={handleSignOutButton}>
        Signout
        <LogOut className="log-out-icon" />
      </button>
    </div>
  );
};

export default SignoutButton;
