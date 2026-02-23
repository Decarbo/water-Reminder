// path: app/onboarding.tsx
import { useWaterStore } from '@/src/store/useWaterStore';
import { useRouter } from 'expo-router'; // 1. Import Router
import { ArrowRight, Cloud } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Dimensions, KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function UltimateOnboarding() {
	const [name, setName] = useState('');
	const [goal, setGoal] = useState('3.0');

	const router = useRouter(); // 2. Initialize Router
	const setProfile = useWaterStore((state) => state.setProfile);

	// Retro Cloud Animation
	const cloudAnim = useSharedValue(0);
	useEffect(() => {
		cloudAnim.value = withRepeat(withTiming(1, { duration: 5000 }), -1, true);
	}, []);

	const animatedCloud = useAnimatedStyle(() => ({
		transform: [{ translateX: interpolate(cloudAnim.value, [0, 1], [-20, 20]) }],
	}));

	const handleBeginFlow = () => {
		if (name.trim().length < 2) {
			Alert.alert('Wait!', 'Please enter your name first.');
			return;
		}

		// FIX: Naam ko Title Case mein convert karna (NIRAJ -> Niraj)
		const formattedName = name
			.trim()
			.toLowerCase()
			.split(' ')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ');

		const goalNum = parseFloat(goal);
		if (isNaN(goalNum) || goalNum <= 0) {
			Alert.alert('Invalid Goal', 'Please set a valid liter target.');
			return;
		}

		// Formatted name store mein bhejein
		setProfile(formattedName, goalNum);

		router.replace('/(tabs)');
	};

	const retroFont = Platform.OS === 'ios' ? 'Courier' : 'serif';

	return (
		<SafeAreaView className="flex-1 bg-[#FDF6E3]">
			<KeyboardAvoidingView
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				className="flex-1">
				<Animated.View style={[animatedCloud, { position: 'absolute', top: 60, left: 40, opacity: 0.2 }]}>
					<Cloud
						size={100}
						color="#94A3B8"
						fill="#94A3B8"
					/>
				</Animated.View>
				<View className="absolute top-[-40] right-[-40] w-64 h-64 bg-[#FFD3B6] rounded-full opacity-30" />

				<View className="flex-1 px-8 justify-between py-12">
					<Animated.View entering={FadeInDown.delay(200)}>
						<Text className="text-[#4A4A4A] text-6xl font-black tracking-tighter uppercase">STAY{'\n'}HYDRATED.</Text>
						<View className="h-1.5 w-24 bg-[#FF8B8B] mt-2" />
						<Text className="text-[#6B7280] text-lg mt-6 font-bold ">Made with 💜</Text>
					</Animated.View>

					<View className="space-y-6">
						<Animated.View
							entering={FadeInDown.delay(400)}
							className="bg-white border-b-[6px] border-r-[6px] border-[#2D3142] p-3 rounded-2xl shadow-sm">
							<Text className="text-[#2D3142] text-[10px] font-black uppercase tracking-[3px] mb-2">Identify Yourself</Text>
							<TextInput
								value={name}
								onChangeText={setName}
								placeholder="YOUR NAME"
								placeholderTextColor="#CBD5E1"
								className="text-[#2D3142] text-2xl font-black uppercase"
							/>
						</Animated.View>

						<Animated.View
							entering={FadeInDown.delay(600)}
							className="bg-white border-b-[6px] border-r-[6px] border-[#2D3142] p-3 mt-4 rounded-2xl shadow-sm">
							<Text className="text-[#2D3142] text-[10px] font-black uppercase tracking-[3px] mb-2">Daily Intake Target</Text>
							<View className="flex-row items-baseline">
								<TextInput
									value={goal}
									onChangeText={setGoal}
									keyboardType="numeric"
									className="text-[#2D3142] text-4xl font-black"
								/>
								<Text className="ml-2 text-[#94A3B8] font-black italic">LITERS</Text>
							</View>
						</Animated.View>
					</View>

					<Animated.View entering={FadeInDown.delay(800)}>
						<Pressable
							onPress={handleBeginFlow}
							className="bg-[#FF8B8B] border-b-[8px] border-r-[8px] border-[#2D3142] h-20 rounded-2xl items-center justify-center active:mt-2 active:border-b-0 active:border-r-0">
							<View className="flex-row items-center">
								<Text className="text-white font-black text-2xl uppercase tracking-widest mr-2">Begin Flow</Text>
								<ArrowRight
									size={24}
									color="white"
									strokeWidth={4}
								/>
							</View>
						</Pressable>
					</Animated.View>
				</View>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}
