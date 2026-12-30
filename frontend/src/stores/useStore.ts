import { create } from 'zustand';
import { VillageRiskAssessment } from '../types';

interface AppState {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  motionEnabled: boolean;
  setMotionEnabled: (enabled: boolean) => void;
  demoScenarioActive: boolean;
  setDemoScenarioActive: (active: boolean) => void;
  selectedVillage: VillageRiskAssessment | null;
  setSelectedVillage: (v: VillageRiskAssessment | null) => void;
  timeMachineOffsetMin: number; // -120 to +120 min
  setTimeMachineOffsetMin: (offset: number) => void;
  themeMode: 'dark' | 'light';
  toggleThemeMode: () => void;
  userName: string;
  setUserName: (name: string) => void;
  userRole: string;
  setUserRole: (role: string) => void;
}

export const useStore = create<AppState>((set) => ({
  soundEnabled: false, // Default OFF per emergency sound policy
  setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
  motionEnabled: true,
  setMotionEnabled: (enabled) => set({ motionEnabled: enabled }),
  demoScenarioActive: false,
  setDemoScenarioActive: (active) => set({ demoScenarioActive: active }),
  selectedVillage: null,
  setSelectedVillage: (v) => set({ selectedVillage: v }),
  timeMachineOffsetMin: 0, // NOW
  setTimeMachineOffsetMin: (offset) => set({ timeMachineOffsetMin: offset }),
  themeMode: 'dark',
  toggleThemeMode: () => set((state) => ({ themeMode: state.themeMode === 'dark' ? 'light' : 'dark' })),
  userName: 'Operator',
  setUserName: (name) => set({ userName: name }),
  userRole: 'Administrator',
  setUserRole: (role) => set({ userRole: role })
}));
