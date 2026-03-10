




import { create } from "zustand";


type PageStore = {
  currentPage: number;
  setCurrentPage: (page: number) => void;
};

export const usePageStore = create<PageStore>((set) => ({
  currentPage: 1,
  setCurrentPage: (page) => set({ currentPage: page }),
}));