import { Outlet, Navigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

export const ProtectedRouteNotAuthenticated = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated === null) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
};

export const ProtectedRouteAuthenticated = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated === null) {
    return null;
  }

  if (isAuthenticated) {
    return <Navigate to={"dashboard"} />;
  }

  return <Outlet />;
};
