




import { create } from "zustand";


type PageStore = {
  page: number;
  setPage: (page: number) => void;
};

export const usePageStore = create<PageStore>((set) => ({
  page: 1,
  setPage: (page) => set({ page }),
}));

