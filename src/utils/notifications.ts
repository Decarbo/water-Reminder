import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import { Platform } from 'react-native';
import { useWaterStore } from '../store/useWaterStore'; // Import same rahega

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowAlert: true,
		shouldPlaySound: true,
		shouldSetBadge: true,
	}),
});

export async function requestNotificationPermissions() {
	const { status: existingStatus } = await Notifications.getPermissionsAsync();
	let finalStatus = existingStatus;

	if (existingStatus !== 'granted') {
		const { status } = await Notifications.requestPermissionsAsync();
		finalStatus = status;
	}

	if (finalStatus !== 'granted') {
		console.log('Permission not granted!');
		return false;
	}

	if (Platform.OS === 'android') {
		await Notifications.setNotificationChannelAsync('hydration-alerts', {
			name: 'Hydration Alerts',
			importance: Notifications.AndroidImportance.MAX,
			vibrationPattern: [0, 250, 250, 250],
			lightColor: '#0ea5e9',
		});
	}
	return true;
}

// Scheduling function
export async function scheduleReminders(minutes: number = 20) {
	try {
		// FIX: Hook ki jagah getState() use karein (Bina component ke data lene ke liye)
		const name = useWaterStore.getState().name;

		await Notifications.cancelAllScheduledNotificationsAsync();

		if (minutes <= 0) {
			console.log('Reminders turned off');
			return;
		}

		await Notifications.scheduleNotificationAsync({
			content: {
				title: 'Its Water Time 💧',
				body: `${name}, pichle ${minutes} minute se aapne paani nahi piya. Ek glass pee lo!`,
				sound: 'default',
			},
			trigger: {
				type: SchedulableTriggerInputTypes.TIME_INTERVAL,
				seconds: minutes * 60,
				repeats: true,
			},
		});
		console.log(`Notification scheduled for every ${minutes} mins`);
	} catch (error) {
		console.error('Error scheduling notification:', error);
	}
}
