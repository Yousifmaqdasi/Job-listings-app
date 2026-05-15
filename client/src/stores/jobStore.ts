import type { Job } from "../types/JobType";
import { create } from "zustand";

// STORE FOR JOBS
type JobStore = {
  jobs: Job[];
  setJobs: (value: Job[]) => void;
};

export const useJobStore = create<JobStore>((set) => ({
  jobs: [],
  setJobs: (value) => set({ jobs: value }),
}));

// STORE FOR SEARCH BAR
type JobSearchStore = {
  searchJob: string;
  setSearchJob: (value: string) => void;
};

export const useJobSearchStore = create<JobSearchStore>((set) => ({
  searchJob: "",
  setSearchJob: (value) => set({ searchJob: value }),
}));

// STORE FOR CATEGORIES
type JobCategoriesStore = {
  jobCategories: string[];
  setJobCategories: (value: string[]) => void;
};

export const useJobCategoriesStore = create<JobCategoriesStore>((set) => ({
  jobCategories: [],
  setJobCategories: (value) => set({ jobCategories: value }),
}));

// STORE FOR VIEW CATEGORIES
type ViewCategories = {
  showAllCategories: boolean;
  setShowAllCategories: (value: boolean) => void;
};

export const useViewCategories = create<ViewCategories>((set) => ({
  showAllCategories: false,
  setShowAllCategories: (value) => set({ showAllCategories: value }),
}));

type JobFilters = {
  location: string;
  setLocation: (value: string) => void;

  contract: string;
  setContract: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;
};

export const useJobFilters = create<JobFilters>((set) => ({
  location: "",
  setLocation: (value) => set({ location: value }),

  contract: "",
  setContract: (value) => set({ contract: value }),

  category: "",
  setCategory: (value) => set({ category: value }),
}));

type filterDropDown = {
  filterDropDown: string;
  setFilterDropDown: (value: string) => void;
};

export const useFilterDropDown = create<filterDropDown>((set) => ({
  filterDropDown: "",
  setFilterDropDown: (value) => set({ filterDropDown: value }),
}));
