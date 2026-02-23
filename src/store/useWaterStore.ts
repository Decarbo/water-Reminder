import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface HistoryRecord {
	date: string;
	amount: number;
	goal: number;
}

interface WaterState {
	name: string;
	goal: number;
	current: number;
	streak: number;
	history: Record<string, HistoryRecord>;
	hasOnboarded: boolean;
	lastUpdated: string;
	extraWater: number; // Changed to number for calculation consistency
	setProfile: (name: string, goal: number) => void;
	addWater: (amount: number) => void;
	undoWater: () => void;
	checkAndReset: () => void;
	reminderInterval: number; // minutes mein
	setReminderInterval: (minutes: number) => void;
}

export const useWaterStore = create<WaterState>()(
	persist(
		(set, get) => ({
			name: '',
			goal: 3.0,
			current: 0,
			streak: 0,
			history: {},
			hasOnboarded: false,
			lastUpdated: new Date().toLocaleDateString('en-US'),
			extraWater: 0,

			setProfile: (name, goal) => set({ name, goal, hasOnboarded: true }),

			addWater: (amount) => {
				const today = new Date().toLocaleDateString();
				const state = get();

				// Calculate new total
				const newAmount = Number((state.current + amount).toFixed(2));

				// Calculate extra water (amount exceeding the goal)
				const newExtra = newAmount > state.goal ? Number((newAmount - state.goal).toFixed(2)) : 0;

				// Update history logic
				const updatedHistory = { ...state.history };
				updatedHistory[today] = {
					date: today,
					amount: newAmount,
					goal: state.goal,
				};

				set({
					current: newAmount,
					extraWater: newExtra,
					lastUpdated: today,
					history: updatedHistory,
				});
			},

			undoWater: () => {
				const today = new Date().toLocaleDateString();
				const state = get();

				const newAmount = Math.max(0, state.current - 0.25);
				const newExtra = newAmount > state.goal ? Number((newAmount - state.goal).toFixed(2)) : 0;

				const updatedHistory = { ...state.history };
				updatedHistory[today] = {
					date: today,
					amount: newAmount,
					goal: state.goal,
				};

				set({
					current: newAmount,
					extraWater: newExtra,
					history: updatedHistory,
				});
			},

			checkAndReset: () => {
				const today = new Date().toLocaleDateString();
				const yesterday = new Date();
				yesterday.setDate(yesterday.getDate() - 1);
				const yesterdayStr = yesterday.toLocaleDateString();

				const { lastUpdated, history, streak } = get();

				if (lastUpdated !== today) {
					let newStreak = streak;
					const yesterdaysRecord = history[yesterdayStr];

					// Check if goal was met yesterday to increment streak
					if (yesterdaysRecord && yesterdaysRecord.amount >= yesterdaysRecord.goal) {
						newStreak += 1;
					} else if (lastUpdated !== yesterdayStr) {
						// Reset streak if a day was completely missed
						newStreak = 0;
					}

					set({
						current: 0,
						extraWater: 0, // Reset extra water for the new day
						lastUpdated: today,
						streak: newStreak,
					});
				}
			},
			reminderInterval: 20, // Default 20 mins
			setReminderInterval: (minutes) => set({ reminderInterval: minutes }),
		}),
		{
			name: 'h2o-app-storage',
			storage: createJSONStorage(() => AsyncStorage),
		}
	)
);

// Subscriber for debugging
useWaterStore.subscribe((state) => {
	console.log('--- Store Update ---');
	console.log(`Current: ${state.current}L | Goal: ${state.goal}L | Extra: ${state.extraWater}L`);
	console.log(state);
});
