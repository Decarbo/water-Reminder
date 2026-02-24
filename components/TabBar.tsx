import React from 'react';
import { View, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import { Tabs, useRouter, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { House, Settings, ArrowUpCircleIcon, BarChart3 } from 'lucide-react-native';

/**
 * RESPONSIVE UI TAB BAR
 * Optimized for 2026: Handles Foldables, Tablets, and standard Mobiles.
 */
function TabBar() {
	const router = useRouter();
	const pathname = usePathname();
	const insets = useSafeAreaInsets();
	const { width } = useWindowDimensions();

	// Best Practice: Constrain width on tablets/landscape to keep it reachable
	const isLargeScreen = width > 600;
	const maxWidth = isLargeScreen ? 500 : width - 40;

	const tabs = [
		{ name: 'index', path: '/', Icon: House },
		{ name: 'streek', path: '/streek', Icon: ArrowUpCircleIcon },
		{ name: 'stats', path: '/stats', Icon: BarChart3 },
		{ name: 'settings', path: '/settings', Icon: Settings },
	];

	return (
		<View style={[styles.container, { paddingBottom: insets.bottom || 15, alignItems: 'center' }]}>
			<View style={[styles.tabBar, { width: maxWidth }]}>
				{tabs.map((tab) => {
					// Logic to handle root path and sub-paths for active state
					const isFocused = pathname === tab.path || (tab.path !== '/' && pathname.startsWith(tab.path));

					return (
						<Pressable
							key={tab.name}
							onPress={() => router.push(tab.path as any)}
							style={styles.tabItem}
							hitSlop={15}>
							<View style={[styles.iconBg, isFocused && styles.activeIconBg]}>
								<tab.Icon
									size={isLargeScreen ? 28 : 24} // Responsive icon size
									color={isFocused ? '#FF8B8B' : '#94A3B8'}
									strokeWidth={isFocused ? 2.5 : 2}
								/>
							</View>
						</Pressable>
					);
				})}
			</View>
		</View>
	);
}

/**
 * MAIN LAYOUT WRAPPER
 */
export default function TabLayout() {
	return (
		<View style={styles.screenWrapper}>
			<Tabs
				tabBar={() => <MyTabBar />}
				screenOptions={{
					headerShown: false,
					animation: 'fade',
				}}>
				<Tabs.Screen name="index" />
				<Tabs.Screen name="streek" />
				<Tabs.Screen name="stats" />
				<Tabs.Screen name="settings" />
			</Tabs>
		</View>
	);
}

const styles = StyleSheet.create({
	screenWrapper: {
		flex: 1,
		backgroundColor: '#F1F4FF',
	},
	container: {
		backgroundColor: 'transparent', // Changed to transparent for floating effect
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		paddingTop: 10,
	},
	tabBar: {
		flexDirection: 'row',
		backgroundColor: 'white',
		height: 65,
		borderRadius: 30,
		alignItems: 'center',
		justifyContent: 'space-around',
		// Modern Glassmorphism-lite Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 10 },
		shadowOpacity: 0.1,
		shadowRadius: 20,
		elevation: 10,
		paddingHorizontal: 10,
	},
	tabItem: {
		alignItems: 'center',
		justifyContent: 'center',
		flex: 1,
	},
	iconBg: {
		padding: 8,
		borderRadius: 20,
		transition: 'all 0.3s ease',
	},
	activeIconBg: {
		backgroundColor: 'rgba(255, 139, 139, 0.1)', // Subtle highlight background
	},
});
