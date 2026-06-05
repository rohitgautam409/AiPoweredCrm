import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  timeFilter: 'today' | 'week' | 'month';
  setTimeFilter: (filter: 'today' | 'week' | 'month') => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  closeSidebar: () => set({ isSidebarOpen: false }),
  timeFilter: 'month',
  setTimeFilter: (filter) => set({ timeFilter: filter }),
}));
