



import { Outlet, Navigate } from "react-router-dom";


type Props = {
  isAuthenticated: boolean | null
}

export const ProtectedRouteNotAuthenticated = ({ isAuthenticated }: Props) => {

  if (isAuthenticated === null) {
    return 
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />
  }

  return <Outlet />
}



export const ProtectedRouteAuthenticated = ({ isAuthenticated }: Props) => {

  if(isAuthenticated) {
    return <Navigate to={"dashboard"}/>
  }

  return <Outlet/>
}




