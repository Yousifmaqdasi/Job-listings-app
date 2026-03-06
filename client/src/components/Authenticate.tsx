



const Authenticate =  async (setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean | null>>) => {

    try {
    const response = await fetch(`http://localhost:3000/api/auth/me`, {
    credentials: "include"
    })

    if (!response.ok) {
    return setIsAuthenticated(false);
    }

    const data = await response.json();
    localStorage.setItem("firstName", data.firstName);
    setIsAuthenticated(true);

    }
    catch (error) {
    setIsAuthenticated(false)
    }
}



export default Authenticate