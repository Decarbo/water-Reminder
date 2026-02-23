import { MyTabBar } from '@/components/TabBar';
import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

export default function TabLayout() {
	return (
		// Yeh wrapper ensure karta hai ki Navbar screen ka apna hissa le
		<View style={{ flex: 1, backgroundColor: '#F1F4FF' }}>
			<Tabs
				tabBar={(props) => <MyTabBar {...props} />}
				screenOptions={{
					headerShown: false,
					animation: 'fade', // Smooth transition for 2026 apps
				}}>
				{/* Screens ko register karna zaroori hai */}
				<Tabs.Screen
					name="index"
					options={{ title: 'Home' }}
				/>
				<Tabs.Screen
					name="streek"
					options={{ title: 'Profile' }}
				/>
				<Tabs.Screen
					name="stats"
					options={{ title: 'stats' }}
				/>
			</Tabs>
		</View>
	);
}
