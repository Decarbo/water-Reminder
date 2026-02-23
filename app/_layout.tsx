import { requestNotificationPermissions, scheduleReminders } from '@/src/utils/notifications';
import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useWaterStore } from '../src/store/useWaterStore';
import './global.css';

function NavigationGuard() {
	const { hasOnboarded } = useWaterStore();
	const segments = useSegments();
	const router = useRouter();
	const navigationState = useRootNavigationState();

	useEffect(() => {
		// Navigation ready hone ka wait karein
		if (!navigationState?.key) return;

		const inTabsGroup = segments[0] === '(tabs)';

		if (!hasOnboarded && inTabsGroup) {
			router.replace('/welcome');
		} else if (hasOnboarded && segments[0] === 'welcome') {
			router.replace('/(tabs)');
		}
	}, [hasOnboarded, segments, navigationState?.key]);

	// Guard ko hamesha null return karna chahiye kyunki yeh sirf logic handle karta hai
	return null;
}

export default function RootLayout() {
	useEffect(() => {
		async function initNotifications() {
			try {
				const hasPermission = await requestNotificationPermissions();
				if (hasPermission) {
					await scheduleReminders();
				}
			} catch (e) {
				console.warn('Notification system failed to initialize:', e);
			}
		}

		initNotifications();
	}, []);
	return (
		<SafeAreaProvider>
			{/* FIX: Stack ke andar hi sab kuch hona chahiye */}
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="index" />
				<Stack.Screen name="welcome" />
				<Stack.Screen
					name="(tabs)"
					options={{ headerShown: false }}
				/>

				{/* YAHAN Galti thi: NavigationGuard ko Stack ke andar rakha
				  taaki ise 'router' ka context mil sake.
				*/}
				<NavigationGuard />
			</Stack>
		</SafeAreaProvider>
	);
}
