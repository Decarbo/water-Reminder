// path: app/index.tsx (Splash with Fluid Loading)
import { useWaterStore } from '@/src/store/useWaterStore';
import { useRouter } from 'expo-router';
import { Cloud, Droplet } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { Platform, Text, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export default function StartAnimation() {
	const router = useRouter();
	const { hasOnboarded } = useWaterStore();

	const fillProgress = useSharedValue(0);
	const floatAnim = useSharedValue(0);

	useEffect(() => {
		// 1. Liquid Filling Animation (Start to End)
		fillProgress.value = withTiming(1, { duration: 2500 });

		// 2. Floating Icon Animation
		floatAnim.value = withRepeat(withTiming(1, { duration: 1500 }), -1, true);

		// 3. Navigation Delay (Animation khatam hone ke thoda baad)
		const timer = setTimeout(() => {
			if (hasOnboarded) {
				router.replace('/(tabs)');
			} else {
				router.replace('/onboarding');
			}
		}, 3500); // 3.5 Seconds taaki flow dikhe

		return () => clearTimeout(timer);
	}, [hasOnboarded]);

	// Liquid Rise Effect Style
	const liquidStyle = useAnimatedStyle(() => {
		return {
			height: `${fillProgress.value * 100}%`, // Percentage based height
			opacity: interpolate(fillProgress.value, [0, 0.1], [0, 1]),
		};
	});

	// Floating Container Style
	const logoContainerStyle = useAnimatedStyle(() => ({
		transform: [{ translateY: interpolate(floatAnim.value, [0, 1], [0, -12]) }],
	}));

	const retroFont = Platform.OS === 'ios' ? 'Courier' : 'serif';

	return (
		<View style={{ flex: 1, backgroundColor: '#FDF6E3', justifyContent: 'center', alignItems: 'center' }}>
			{/* Decorative Retro Clouds */}
			<View style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.15 }}>
				<Cloud
					size={120}
					color="#94A3B8"
					fill="#94A3B8"
				/>
			</View>

			<View style={{ alignItems: 'center' }}>
				{/* The Animated Filling Vessel */}
				<Animated.View style={[logoContainerStyle]}>
					<View
						style={{
							width: 140,
							height: 140,
							backgroundColor: 'white',
							borderRadius: 45,
							borderWidth: 8,
							borderColor: '#2D3142',
							overflow: 'hidden',
							justifyContent: 'flex-end',
							position: 'relative',
						}}>
						{/* Fluid / Water Layer */}
						<Animated.View
							style={[
								liquidStyle,
								{
									backgroundColor: '#00BCD4',
									width: '100%',
									position: 'absolute',
									bottom: 0,
								},
							]}
						/>

						{/* Centered Droplet Icon */}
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
								color="#2D3142" // Solid color for retro contrast
								fill={fillProgress.value > 0.6 ? 'white' : 'none'}
							/>
						</View>
					</View>
				</Animated.View>

				{/* Brand Text */}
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

				{/* Synchronizing Indicator */}
				<View
					style={{
						marginTop: 20,
						backgroundColor: '#2D3142',
						paddingHorizontal: 20,
						paddingVertical: 6,
						borderRadius: 12,
						borderBottomWidth: 4,
						borderRightWidth: 4,
						borderColor: '#4A4A4A',
					}}>
					<Text style={{ fontFamily: retroFont, color: '#FDF6E3', fontSize: 10, fontWeight: 'bold', letterSpacing: 2 }}>FLOWING...</Text>
				</View>
			</View>

			{/* Static Retro Line */}
			<View style={{ position: 'absolute', bottom: 60, width: 60, height: 4, backgroundColor: '#FF8B8B' }} />
		</View>
	);
}
