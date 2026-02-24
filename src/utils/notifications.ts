import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import { Platform } from 'react-native';
import { useWaterStore } from '../store/useWaterStore';

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowAlert: true,
		shouldPlaySound: true,
		shouldSetBadge: true,
		priority: Notifications.AndroidNotificationPriority.MAX,
	}),
});

export async function requestNotificationPermissions() {
	const { status: existingStatus } = await Notifications.getPermissionsAsync();
	let finalStatus = existingStatus;

	if (existingStatus !== 'granted') {
		const { status } = await Notifications.requestPermissionsAsync();
		finalStatus = status;
	}

	if (finalStatus !== 'granted') return false;

	if (Platform.OS === 'android') {
		// FIXED: Enums ko carefully handle kiya gaya hai 2026 standards ke liye
		await Notifications.setNotificationChannelAsync('hydration-alerts', {
			name: 'Hydration Alerts',
			importance: Notifications.AndroidImportance.MAX,
			vibrationPattern: [0, 250, 250, 250],
			lightColor: '#0ea5e9',
			enableVibrate: true,
			// Agar 'AndroidVisibility' undefined hai toh fallback to 1 (Public)
			lockscreenVisibility: Notifications.AndroidVisibility?.PUBLIC || 1,
			bypassDnd: false,
		});
	}
	return true;
}

export async function scheduleReminders(minutes: number = 20) {
	try {
		const { name } = useWaterStore.getState();

		// 2026 Rule: Always check if notifications are enabled before scheduling
		const { status } = await Notifications.getPermissionsAsync();
		if (status !== 'granted') return;

		await Notifications.cancelAllScheduledNotificationsAsync();

		if (minutes <= 0) return;

		const intervalSeconds = minutes * 60;

		await Notifications.scheduleNotificationAsync({
			content: {
				title: 'Its Water Time 😊',
				body: `${name}, it's been ${minutes} minutes. Time for a glass!`,
				sound: 'default',
				priority: Notifications.AndroidNotificationPriority?.MAX || 'high',
				android: {
					channelId: 'hydration-alerts',
					categoryIdentifier: 'alarm',
					color: '#0ea5e9',
				},
			},
			trigger: {
				type: SchedulableTriggerInputTypes.TIME_INTERVAL,
				seconds: intervalSeconds,
				repeats: true,
			},
		});
	} catch (error) {
		console.error('Notification System Error:', error);
	}
}
