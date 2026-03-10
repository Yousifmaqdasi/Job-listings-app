


import { create } from "zustand";

type ThemeStore = {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

export const useThemeStore = create<ThemeStore>((set) => ({
  darkMode: localStorage.getItem("darkMode") === "true",
  
  setDarkMode: (value) => {
    localStorage.setItem("darkMode", value.toString());
    set({ darkMode: value });
  },
}));