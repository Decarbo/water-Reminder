// path: app/index.tsx
import { useWaterStore } from '@/src/store/useWaterStore';
import { useRouter } from 'expo-router';
import { Cloud, Droplet } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Platform, Text, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export default function StartAnimation() {
	const router = useRouter();
	const { hasOnboarded } = useWaterStore();

	// Shared values
	const fillHeight = useSharedValue(0);
	const floatValue = useSharedValue(0);

	useEffect(() => {
		// 1. Force start the filling animation
		fillHeight.value = withTiming(1, {
			duration: 2500,
			easing: Easing.out(Easing.exp),
		});

		// 2. Continuous floating
		floatValue.value = withRepeat(withTiming(1, { duration: 1500 }), -1, true);

		// 3. Navigation delay
		const timer = setTimeout(() => {
			if (hasOnboarded) {
				router.replace('/(tabs)');
			} else {
				router.replace('/welcome');
			}
		}, 3500);

		return () => clearTimeout(timer);
	}, [hasOnboarded]);

	// FIXED: Liquid Rise Style
	const liquidAnimationStyle = useAnimatedStyle(() => {
		return {
			// Hum 140px ke container mein height 0 se 140px kar rahe hain
			height: interpolate(fillHeight.value, [0, 1], [0, 140]),
			backgroundColor: '#00BCD4',
			width: '100%',
			position: 'absolute',
			bottom: 0,
		};
	});

	const containerAnimationStyle = useAnimatedStyle(() => ({
		transform: [{ translateY: interpolate(floatValue.value, [0, 1], [0, -12]) }],
	}));

	const retroFont = Platform.OS === 'ios' ? 'Courier' : 'serif';

	return (
		<View style={{ flex: 1, backgroundColor: '#FDF6E3', justifyContent: 'center', alignItems: 'center' }}>
			{/* Clouds */}
			<View style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.15 }}>
				<Cloud
					size={100}
					color="#94A3B8"
					fill="#94A3B8"
				/>
			</View>

			<View style={{ alignItems: 'center' }}>
				{/* The Vessel Container */}
				<Animated.View style={[containerAnimationStyle]}>
					<View
						style={{
							width: 140,
							height: 140,
							backgroundColor: 'white',
							borderRadius: 45,
							borderWidth: 8,
							borderColor: '#2D3142',
							overflow: 'hidden',
							position: 'relative',
						}}>
						{/* THIS IS THE ANIMATED WATER */}
						<Animated.View style={liquidAnimationStyle} />

						{/* Centered Icon */}
						<View
							style={{
								position: 'absolute',
								top: 0,
								left: 0,
								right: 0,
								bottom: 0,
								justifyContent: 'center',
								alignItems: 'center',
								zIndex: 10,
							}}>
							<Droplet
								size={60}
								color="#2D3142"
								fill={fillHeight.value > 0.5 ? 'white' : 'none'}
							/>
						</View>
					</View>
				</Animated.View>

				{/* Oasis Text */}
				<Text
					style={{
						fontFamily: retroFont,
						color: '#2D3142',
						fontSize: 48,
						fontWeight: '900',
						marginTop: 35,
						letterSpacing: -3,
					}}>
					Oasis
				</Text>

				<View className="mt-6 bg-[#2D3142] px-6 py-2 rounded-xl border-b-4 border-r-4 border-slate-600">
					<Text className="text-[#FDF6E3] text-[10px] font-black tracking-[4px]">FLOWING...</Text>
				</View>
			</View>
		</View>
	);
}
