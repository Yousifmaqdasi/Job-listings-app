


import { create } from "zustand";


type AuthStore = {
    isAuthenticated: boolean | null
    setIsAuthenticated: (value: boolean | null) => void
}


export const useAuthStore = create<AuthStore> ((set) => ({
    isAuthenticated: null,
    setIsAuthenticated: (value) => set({isAuthenticated: value})
}))

