


import type { Job } from "../types/JobType";
import { create } from "zustand";



type JobStore = {
    jobs: Job[]
    setJobs: (value: Job[]) => void
}


export const useJobStore = create<JobStore> ((set) => ({
    jobs: [],
    setJobs: (value) => set({jobs: value})
}))



type JobSearchStore = {
  searchJob: string;
  setSearchJob: (value: string) => void;
}

export const useJobSearchStore = create<JobSearchStore>((set) => ({
  searchJob: "",
  setSearchJob: (value) => set({ searchJob: value }),
}));



type JobCategoriesStore = {
  jobCategories: string[]
  setJobCategories: (value: string[]) => void
}


export const useJobCategoriesStore = create<JobCategoriesStore> ((set) => ({
  jobCategories: [],
  setJobCategories: (value) => set({jobCategories: value})
}))