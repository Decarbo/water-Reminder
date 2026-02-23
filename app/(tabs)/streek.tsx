// path: app/(tabs)/streek.tsx
import { Award, Calendar as CalendarIcon, Droplet, TrendingUp, Zap } from 'lucide-react-native';
import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWaterStore } from '../../src/store/useWaterStore';

export default function StreekScreen() {
	const { streak, history, name, goal } = useWaterStore();

	// --- 1. Stats Calculations ---
	const historyArray = Object.values(history);
	const totalLiters = historyArray.reduce((acc, curr) => acc + curr.amount, 0).toFixed(1);
	const avgHydration = historyArray.length > 0 ? ((historyArray.reduce((acc, curr) => acc + curr.amount / curr.goal, 0) / historyArray.length) * 100).toFixed(0) : 0;

	// --- 2. Calendar Marking Logic (Fixed Format) ---
	const markedDates = useMemo(() => {
		const marks: any = {};
		Object.keys(history).forEach((dateKey) => {
			try {
				const parts = dateKey.split('/');
				if (parts.length !== 3) return;
				const year = parts[2];
				const month = parts[0].padStart(2, '0');
				const day = parts[1].padStart(2, '0');
				const formattedDate = `${year}-${month}-${day}`;

				const record = history[dateKey];
				const isMet = record.amount >= record.goal;

				marks[formattedDate] = {
					customStyles: {
						container: {
							backgroundColor: isMet ? '#C6F7E2' : '#FFE2E2',
							borderRadius: 12,
							justifyContent: 'center',
							alignItems: 'center',
						},
						text: {
							color: isMet ? '#00C48C' : '#FF6B6B',
							fontWeight: 'bold',
						},
					},
				};
			} catch (e) {
				console.log('Date Error:', e);
			}
		});
		return marks;
	}, [history]);

	return (
		<SafeAreaView className="flex-1 bg-[#F1F4FF]">
			<ScrollView
				className="px-6"
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 140 }}>
				{/* Header */}
				<View className="pt-8 pb-6">
					<Text className="text-[#5D6B8F] text-sm font-medium">Your Achievements</Text>
					<Text className="text-[#2D3142] text-3xl font-black">Hydration Insights</Text>
				</View>

				{/* 1. Custom Calendar Bento Card */}
				<View className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-white mb-6 p-4">
					<View className="flex-row items-center mb-2 px-2">
						<CalendarIcon
							size={18}
							color="#5D6B8F"
						/>
						<Text className="text-[#5D6B8F] font-bold ml-2">Monthly History</Text>
					</View>
					<Calendar
						markingType={'custom'}
						markedDates={markedDates}
						theme={{
							calendarBackground: '#ffffff',
							todayTextColor: '#00BCD4',
							dayTextColor: '#2D3142',
							monthTextColor: '#2D3142',
							textDayFontWeight: '600',
							textMonthFontWeight: '900',
							textDayFontSize: 14,
							textMonthFontSize: 18,
						}}
					/>
				</View>

				{/* 2. Stats Bento Grid */}
				<View className="flex-row flex-wrap justify-between">
					{/* Lifetime Total Card */}
					<View className="w-full bg-white p-6 rounded-[35px] mb-4 shadow-sm flex-row items-center border border-white">
						<View className="bg-[#D1F5FF] p-4 rounded-3xl">
							<Droplet
								size={28}
								color="#00BCD4"
							/>
						</View>
						<View className="ml-5">
							<Text className="text-slate-400 font-bold text-xs uppercase tracking-widest">Lifetime Total</Text>
							<Text className="text-[#2D3142] text-3xl font-black">{totalLiters}L</Text>
						</View>
					</View>

					{/* Small Bento Cards */}
					<View className="w-[48%] bg-white p-5 rounded-[35px] mb-4 shadow-sm items-center border border-white">
						<TrendingUp
							size={24}
							color="#9067FF"
						/>
						<Text className="text-[#2D3142] text-2xl font-black mt-2">{avgHydration}%</Text>
						<Text className="text-slate-400 font-bold text-[10px] text-center uppercase">Consistency</Text>
					</View>

					<View className="w-[48%] bg-white p-5 rounded-[35px] mb-4 shadow-sm items-center border border-white">
						<Zap
							size={24}
							color="#FF6B6B"
						/>
						<Text className="text-[#2D3142] text-2xl font-black mt-2">{streak}</Text>
						<Text className="text-slate-400 font-bold text-[10px] text-center uppercase">Current Streak</Text>
					</View>
				</View>

				{/* 3. Milestones Section */}
				<View className="mt-4">
					<View className="flex-row justify-between items-center mb-4">
						<Text className="text-[#2D3142] text-xl font-black">Milestones</Text>
						<Award
							size={20}
							color="#FFD700"
						/>
					</View>

					<ScrollView
						horizontal
						showsHorizontalScrollIndicator={false}
						contentContainerStyle={{
							justifyContent: 'space-between',
							alignItems: 'center',
							padding: 4,
							paddingHorizontal: 16,
						}}
						className=" w-full">
						{[
							{ title: 'Newbie', desc: 'First 5L', icon: '🌱', color: '#C6F7E2' },
							{ title: 'Hydrated', desc: '7 Day Streak', icon: '🌊', color: '#D1F5FF' },
							{ title: 'Master', desc: '50L Total', icon: '👑', color: '#FFE2E2' },
						].map((badge, i) => (
							<View
								key={i}
								style={{ backgroundColor: badge.color }}
								className="p-5 rounded-[35px] w-32 mx-2 items-center shadow-sm">
								<Text className="text-3xl mb-2">{badge.icon}</Text>
								<Text className="text-[#2D3142] font-black text-xs text-center">{badge.title}</Text>
								<Text className="text-slate-500 text-[8px] font-bold text-center uppercase mt-1">{badge.desc}</Text>
							</View>
						))}
					</ScrollView>
				</View>

				<View className="mt-8 bg-[#D1F5FF] p-6 rounded-[30px] shadow-lg">
					<View className="flex-row items-center mb-4">
						<CalendarIcon
							size={18}
							color="black"
						/>
						<Text className="text-gray-950 font-bold ml-2">Recent Logs</Text>
					</View>
					{Object.values(history)
						.slice(-3)
						.reverse()
						.map((item, i) => (
							<View
								key={i}
								className="flex-row justify-between items-center py-4 border-b border-white">
								<Text className="text-gray-950/60 font-medium">{item.date}</Text>
								<Text className="text-gray-950 font-bold">
									{item.amount}L <Text className="text-gray-950/40">/ {item.goal}L</Text>
								</Text>
							</View>
						))}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
