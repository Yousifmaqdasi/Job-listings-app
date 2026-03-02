


import { useNavigate } from "react-router";

type Props = {
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
};

const SignoutButton = ({ setIsAuthenticated }: Props) => {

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
      navigate('/')

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <button onClick={handleSignOutButton}>Signout</button>
    </div>
  );
};

export default SignoutButton;
