import { Droplet, Flame, History, Home, Plus, Settings, Trophy, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Dimensions, Pressable, Text, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');
const AnimatedPath = Animated.createAnimatedComponent(Path);

const HomeScreen = () => {
	const goal = 3.0;
	const [current, setCurrent] = useState(0);
	const [streak, setStreak] = useState(12);
	const [isGoalReached, setIsGoalReached] = useState(false);

	const waveOffset = useSharedValue(0);
	const fillLevel = useSharedValue(0);
	const streakScale = useSharedValue(1);

	// Animation: Wave Horizontal
	useEffect(() => {
		waveOffset.value = withRepeat(withTiming(1, { duration: 2000, easing: Easing.linear }), -1, false);
	}, []);

	// Logic: Check for Goal Completion
	useEffect(() => {
		const percentage = Math.min((current / goal) * 100, 100);
		fillLevel.value = withTiming(percentage, { duration: 1000 });

		if (current >= goal && !isGoalReached) {
			setIsGoalReached(true);
			setStreak((prev) => prev + 1);

			streakScale.value = withSequence(withSpring(1.4), withSpring(1));

			Alert.alert('Goal Reached! 🏆', "Niraj, you've hit your 3L goal. Keep it up!");
		}
	}, [current]);

	const addWater = (amount: number) => {
		setCurrent((prev) => parseFloat((prev + amount).toFixed(2)));
	};

	const animatedProps = useAnimatedProps(() => {
		const moveX = waveOffset.value * 100;
		const height = interpolate(fillLevel.value, [0, 100], [180, 0]);

		const d = `
      M0 ${height}
      C${25 + moveX} ${height - 15}, ${75 + moveX} ${height + 15}, 100 ${height}
      V200 H0 Z
    `;
		return { d };
	});

	// Specifically using the Reanimated shared value for the scale animation
	const streakAnimationStyle = useAnimatedStyle(() => ({
		transform: [{ scale: streakScale.value }],
	}));

	return (
		<SafeAreaView className="flex-1 bg-slate-50">
			{/* Header */}
			<View className="px-6 py-4 flex-row justify-between items-center">
				<View>
					<Text className="text-slate-400 text-xs font-bold uppercase tracking-widest">Hydration Level</Text>
					<Text className="text-slate-900 text-2xl font-black">Hi, Niraj 👋</Text>
				</View>
				<Pressable className="h-12 w-12 bg-white rounded-2xl items-center justify-center shadow-sm border border-slate-100 active:scale-90">
					<History
						size={22}
						color="#64748b"
					/>
				</Pressable>
			</View>

			<View className="px-6 flex-1">
				{/* Animated Water Tank Card */}
				<View className={`h-72 rounded-[45px] mt-4 shadow-2xl overflow-hidden relative border ${isGoalReached ? 'bg-emerald-900 border-emerald-400' : 'bg-slate-900 border-slate-800'}`}>
					<View className="absolute bottom-0 left-0 right-0 top-0">
						<Svg
							height="100%"
							width="100%"
							viewBox="0 0 100 200"
							preserveAspectRatio="none">
							<AnimatedPath
								animatedProps={animatedProps}
								fill={isGoalReached ? '#34d399' : '#38bdf8'}
								opacity={0.6}
							/>
						</Svg>
					</View>

					<View className="flex-1 items-center justify-center z-10">
						<View className="bg-white/10 p-4 rounded-full mb-2">
							<Droplet
								size={32}
								color="white"
								fill="white"
							/>
						</View>
						<View className="flex-row items-baseline">
							<Text className="text-white text-7xl font-black">{current}</Text>
							<Text className="text-white/60 text-xl font-bold ml-2">/ {goal}L</Text>
						</View>
						<Text className="text-white/80 font-bold uppercase tracking-widest mt-2">{isGoalReached ? 'Goal Achieved!' : `${((current / goal) * 100).toFixed(0)}% Daily Goal`}</Text>
					</View>
				</View>

				{/* Quick Stats */}
				<View className="flex-row mt-6 justify-between">
					{/* Reanimated Animated.View */}
					<Animated.View
						style={streakAnimationStyle}
						className={`p-5 rounded-[32px] flex-1 mr-2 border shadow-sm items-center ${isGoalReached ? 'bg-orange-50 border-orange-200' : 'bg-white border-slate-100'}`}>
						<Flame
							size={24}
							color={isGoalReached ? '#f97316' : '#cbd5e1'}
							fill={isGoalReached ? '#f97316' : 'none'}
						/>
						<Text className="text-slate-400 text-[10px] font-bold mt-1 uppercase">Streak</Text>
						<Text className={`font-black text-xl ${isGoalReached ? 'text-orange-600' : 'text-slate-900'}`}>{streak} Days</Text>
					</Animated.View>

					<View className="bg-white p-5 rounded-[32px] flex-1 ml-2 border border-slate-100 shadow-sm items-center">
						<Trophy
							size={20}
							color="#f59e0b"
						/>
						<Text className="text-slate-400 text-[10px] font-bold mt-1 uppercase">Target</Text>
						<Text className="text-slate-900 font-black text-xl">3.0 L</Text>
					</View>
				</View>

				{/* Quick Add Buttons */}
				<View className="mt-8">
					<Text className="text-slate-900 text-lg font-black mb-4 px-2">Quick Add</Text>
					<View className="flex-row justify-between">
						{[0.25, 0.5, 0.75].map((amount) => (
							<Pressable
								key={amount}
								onPress={() => addWater(amount)}
								className="bg-white w-[30%] py-6 rounded-[35px] items-center border border-slate-100 shadow-sm active:bg-blue-50 active:scale-90">
								<Text className="text-sky-500 font-black text-lg">+{amount}L</Text>
							</Pressable>
						))}
					</View>
				</View>
			</View>

			{/* Floating Bottom Navbar */}
			<View className="px-6 pb-6">
				<View className="bg-slate-900 h-20 rounded-[35px] flex-row items-center justify-around px-4 relative">
					<Pressable className="p-2">
						<Home
							size={24}
							color="white"
						/>
					</Pressable>
					<Pressable className="p-2 opacity-40">
						<History
							size={24}
							color="white"
						/>
					</Pressable>

					<View className="relative -top-8">
						<Pressable
							onPress={() => addWater(0.25)}
							className="bg-sky-400 h-16 w-16 rounded-full items-center justify-center shadow-lg shadow-sky-400 border-[6px] border-slate-50 active:scale-90">
							<Plus
								size={32}
								color="white"
								strokeWidth={4}
							/>
						</Pressable>
					</View>

					<Pressable className="p-2 opacity-40">
						<User
							size={24}
							color="white"
						/>
					</Pressable>
					<Pressable className="p-2 opacity-40">
						<Settings
							size={24}
							color="white"
						/>
					</Pressable>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default HomeScreen;
