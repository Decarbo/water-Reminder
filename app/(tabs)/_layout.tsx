import * as Haptics from 'expo-haptics'; // 1. Haptics Import kiya
import { Tabs, usePathname, useRouter } from 'expo-router';
import { ArrowUpCircleIcon, House, Settings } from 'lucide-react-native';
import React from 'react';
import { Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * PREMIUM TAB BAR WITH HAPTIC FEEDBACK
 */
function MyTabBar() {
	const router = useRouter();
	const pathname = usePathname();
	const insets = useSafeAreaInsets();
	const { width } = useWindowDimensions();

	const isLargeScreen = width > 600;
	const maxWidth = isLargeScreen ? 450 : width - 20;

	const tabs = [
		{ name: 'index', path: '/', Icon: House },
		{ name: 'streek', path: '/streek', Icon: ArrowUpCircleIcon },
		{ name: 'settings', path: '/settings', Icon: Settings },
	];

	const handleTabPress = (path: string) => {
		if (Platform.OS !== 'web') {
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
		}
		router.push(path as any);
	};

	return (
		<View style={[styles.tabBarWrapper, { paddingBottom: insets.bottom || 15 }]}>
			<View style={[styles.tabBar, { width: maxWidth }]}>
				{tabs.map((tab) => {
					const isFocused = pathname === tab.path || (tab.path !== '/' && pathname.startsWith(tab.path));

					const animatedIconStyle = useAnimatedStyle(() => ({
						transform: [{ scale: withSpring(isFocused ? 1.15 : 1) }],
					}));

					return (
						<Pressable
							key={tab.name}
							onPress={() => handleTabPress(tab.path)} // 3. Haptic handle call kiya
							style={styles.tabItem}
							hitSlop={15}>
							<Animated.View style={[styles.iconBg, isFocused && styles.activeIconBg, animatedIconStyle]}>
								<tab.Icon
									size={isLargeScreen ? 28 : 24}
									color={isFocused ? '#0ea5e9' : '#94A3B8'}
									strokeWidth={isFocused ? 2.5 : 2}
								/>
							</Animated.View>
						</Pressable>
					);
				})}
			</View>
		</View>
	);
}

export default function TabLayout() {
	return (
		<View style={styles.screenWrapper}>
			<View style={{ flex: 1 }}>
				<Tabs
					tabBar={() => <MyTabBar />}
					screenOptions={{
						headerShown: false,
						animation: 'fade',
						contentStyle: {
							backgroundColor: 'black',
							borderTopLeftRadius: 50,
							borderTopRightRadius: 50,
							overflow: 'hidden',
						},
					}}>
					<Tabs.Screen name="index" />
					<Tabs.Screen name="streek" />
					<Tabs.Screen name="settings" />
				</Tabs>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	screenWrapper: {
		flex: 1,
		backgroundColor: '#F1F4FF', // Is background par rounded black screen dikhegi
	},
	tabBarWrapper: {
		backgroundColor: 'white',
		borderTopWidth: 1,
		borderTopColor: '#F1F5F9',
		alignItems: 'center',
		paddingTop: 10,
		borderTopStartRadius: 20,
		borderTopEndRadius: 20,
	},
	tabBar: {
		flexDirection: 'row',
		backgroundColor: '#FFFFFF',
		height: 65,
		borderRadius: 25,
		alignItems: 'center',
		justifyContent: 'space-around',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.05,
		shadowRadius: 10,
		elevation: 5,
		borderWidth: 1,
		borderColor: '#F1F5F9',
	},
	tabItem: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
	},
	iconBg: {
		padding: 10,
		borderRadius: 18,
	},
	activeIconBg: {
		backgroundColor: '#F0F9FF',
	},
});
