import * as Haptics from 'expo-haptics'; // 1. Haptics Import
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle2, Flame, Plus, Trophy, Undo } from 'lucide-react-native';
import React, { useEffect, useMemo } from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWaterStore } from '../../src/store/useWaterStore';

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export default function HomeScreen() {
	const { name, goal, current, addWater, undoWater, checkAndReset, extraWater, streak, history, reminderInterval } = useWaterStore();

	const isGoalReached = current >= goal;
	const progressPercent = Math.min((current / goal) * 100, 100);

	useEffect(() => {
		checkAndReset();
	}, []);

	// Haptic Helpers for 2026 UX
	const handleAddWater = (amount: number) => {
		addWater(amount);
		if (Platform.OS !== 'web') {
			// Success vibration: jab user goal ki taraf badhta hai
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
		}
	};

	const handleUndo = () => {
		undoWater();
		if (Platform.OS !== 'web') {
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
		}
	};

	const lastFiveDays = useMemo(() => {
		return Array.from({ length: 7 }).map((_, i) => {
			const d = new Date();
			d.setDate(d.getDate() - (4 - i));
			const dateStr = d.toLocaleDateString();
			const record = history[dateStr];

			return {
				dayName: d.toLocaleDateString('en-US', { weekday: 'short' }).charAt(0),
				isMet: record ? record.amount >= record.goal : false,
				isToday: i === 4,
			};
		});
	}, [history, current]);

	const animatedProgressStyle = useAnimatedStyle(() => {
		return {
			width: withSpring(`${progressPercent}%`, { damping: 20, stiffness: 90 }),
		};
	});

	return (
		<SafeAreaView className="flex-1 bg-[#F1F4FF]">
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 140 }}
				className="px-6">
				{/* Header */}
				<View className="pt-8 pb-6 flex-row justify-between items-center">
					<View>
						<Text className="text-[#5D6B8F] text-sm font-medium">Daily Hydration</Text>
						<Text className="text-[#2D3142] text-2xl font-black">Hi, {name}</Text>
						<View className="flex-row items-center mt-2 opacity-60">
							<View className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
							<Text className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Smart Reminders Active ({reminderInterval}m)</Text>
						</View>
					</View>

					<Pressable
						onPress={handleUndo} // Updated to handle Haptics
						className="bg-white p-3 rounded-2xl shadow-sm active:scale-90">
						<Undo
							size={20}
							color="#5D6B8F"
						/>
					</Pressable>
				</View>

				{/* Modern Linear Progress Card */}
				<View className="bg-white p-6 rounded-[35px] shadow-sm border border-white mb-6">
					<View className="flex-row justify-between items-end mb-4">
						<View>
							<Text className="text-slate-400 text-xs font-bold uppercase tracking-wider">Today's Intake</Text>
							<View className="flex-row items-baseline">
								<Text className="text-[#2D3142] text-4xl font-black">{current}</Text>
								<Text className="text-slate-400 text-lg font-bold"> / {goal}L</Text>
							</View>
						</View>
						<View className="bg-[#D1F5FF] px-3 py-1 rounded-full">
							<Text className="text-[#00BCD4] font-black text-xs">{Math.round(progressPercent)}%</Text>
						</View>
					</View>

					<View className="h-3 w-full bg-[#F1F4FF] rounded-full overflow-hidden">
						<AnimatedGradient
							colors={['#00E5FF', '#00BCD4']}
							start={{ x: 0, y: 0 }}
							end={{ x: 1, y: 0 }}
							style={[animatedProgressStyle, { height: '100%' }]}
						/>
					</View>
				</View>

				{/* Last 5 Days Activity Grid */}
				<View className="mb-6">
					<Text className="text-[#5D6B8F] text-[10px] font-black uppercase tracking-[2px] mb-3 ml-1">Activity Streak</Text>
					<View className="flex-row justify-between bg-white p-5 rounded-[35px] shadow-sm border border-white">
						{lastFiveDays.map((day, index) => (
							<View
								key={index}
								className="items-center">
								<View className={`h-11 w-11 rounded-2xl items-center justify-center ${day.isMet ? 'bg-[#C6F7E2]' : 'bg-[#F1F4FF]'} ${day.isToday && !day.isMet ? 'border border-[#D1F5FF]' : ''}`}>
									{day.isMet ? (
										<CheckCircle2
											size={20}
											color="#00C48C"
										/>
									) : (
										<Text className="text-slate-300 font-bold">{day.dayName}</Text>
									)}
								</View>
								<Text className={`text-[9px] mt-2 font-black ${day.isToday ? 'text-[#00BCD4]' : 'text-slate-400'}`}>{day.isToday ? 'TODAY' : `DAY ${index + 1}`}</Text>
							</View>
						))}
					</View>
				</View>

				{/* Bento Bottom Stats */}
				<View className="flex-row justify-between">
					<View className="w-[48%] bg-[#FFE2E2] p-5 rounded-[30px]">
						<Flame
							size={20}
							color="#FF6B6B"
						/>
						<Text className="text-[#FF6B6B] font-black text-xl mt-2">{streak} Days</Text>
						<Text className="text-[#FF6B6B]/70 font-bold text-[10px] uppercase">Current Streak</Text>
					</View>
					<View className="w-[48%] bg-[#E8DFFF] p-5 rounded-[30px]">
						<Trophy
							size={20}
							color="#9067FF"
						/>
						<Text className="text-[#9067FF] font-black text-xl mt-2">{extraWater}L</Text>
						<Text className="text-[#9067FF]/70 font-bold text-[10px] uppercase">Daily Surplus</Text>
					</View>
				</View>
			</ScrollView>

			{/* Floating Simple Action Pill */}
			<View className="absolute bottom-24 left-0 right-0 items-center">
				<Pressable
					onPress={() => handleAddWater(0.25)} // Updated for Haptics
					className="bg-[#FF8B8B] px-10 py-5 rounded-full flex-row items-center shadow-xl shadow-[#FF8B8B]/40 active:scale-95">
					<Plus
						size={24}
						color="white"
						strokeWidth={3}
					/>
					<Text className="text-white font-black ml-3 text-lg uppercase tracking-widest">250ml🥛</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}
