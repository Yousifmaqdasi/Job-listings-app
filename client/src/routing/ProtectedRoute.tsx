



import { Outlet } from "react-router";
import { useNavigate } from "react-router";

type Props = {
    isAuthenticated: boolean
}

const ProtectedRoute = ({isAuthenticated}: Props) => {
    const navigate = useNavigate()
    
    if (!isAuthenticated) {
        navigate('/signin')
    }
 
  return <Outlet />;
}

export default ProtectedRoute