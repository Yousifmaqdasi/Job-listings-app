


import { useAuthStore } from "../stores/authStore";



const getMe = () =>
    fetch("http://localhost:3000/api/auth/me", {
        credentials: "include",
    }
)


const refreshToken = () =>
    fetch("http://localhost:3000/api/auth/refresh", {
        method: "POST",
        credentials: "include",
    }
)


export const authenticate = async () => {

  const setIsAuthenticated = useAuthStore.getState().setIsAuthenticated

  try {
    let response = await getMe();

    if (!response.ok) {
      const refresh = await refreshToken();
      if (!refresh.ok) return setIsAuthenticated(false);

      response = await getMe();
      if (!response.ok) return setIsAuthenticated(false);
    }

    const user = await response.json();
    localStorage.setItem("firstName", user.firstName);
    setIsAuthenticated(true);

  } catch {
    setIsAuthenticated(false);
  }
};
