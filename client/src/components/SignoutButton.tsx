


import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";

type Props = {
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>
};

const SignoutButton = ({ setIsAuthenticated, setDarkMode }: Props) => {

  const navigate = useNavigate()

  const handleSignOutButton = async () => {

    try {
      const response = await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Could not logout");
      }

      setIsAuthenticated(false);
      setDarkMode(false)
      navigate('/')

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <button className="sign-out-btn" onClick={handleSignOutButton}>Signout<LogOut className="log-out-icon"/></button>
    </div>
  );
};

export default SignoutButton;
