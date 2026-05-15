import "./App.css";

import { useState, useEffect } from "react";
import AppRoutes from "./routing/AppRoutes";
import NavBar from "./components/NavBar";
import { authenticate } from "./components/Authenticate";
import { useThemeStore } from "./stores/themeStore";
import {
  useJobStore,
  useJobCategoriesStore,
  useViewCategories,
} from "./stores/jobStore";
import { useAuthStore } from "./stores/authStore";
import { useSearchParams } from "react-router";
import { useLocation } from "react-router";

function App() {
  const [loading, setLoading] = useState(false);

  const jobs = useJobStore((state) => state.jobs);
  const setJobs = useJobStore((state) => state.setJobs);
  const darkMode = useThemeStore((state) => state.darkMode);
  const setJobCategories = useJobCategoriesStore(
    (state) => state.setJobCategories,
  );
  const showAllCategories = useViewCategories(
    (state) => state.showAllCategories,
  );
  const setIsAuthenticated = useAuthStore((state) => state.setIsAuthenticated);

  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const location = useLocation();

  useEffect(() => {
    authenticate(setIsAuthenticated);
  }, []);

  useEffect(() => {
    if (!location.pathname.startsWith("/jobs")) return;

    const fetchJobs = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:3000/api/jobs?page=${page}`,
        );

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        setJobs(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [page, location.pathname]);

  useEffect(() => {
    document.body.className = darkMode ? "" : "light-mode";
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const categories: string[] = [];

    jobs.forEach((job) => {
      job.tags?.forEach((tag) => {
        if (categories.includes(tag)) return;
        categories.push(tag);
      });
    });

    setJobCategories(
      showAllCategories ? categories.slice(0, 19) : categories.slice(0, 8),
    );
  }, [jobs, showAllCategories]);

  return (
    <div className="main-container">
      <NavBar />
      <AppRoutes loading={loading} />
    </div>
  );
}

export default App;
