import { scheduleReminders } from '@/src/utils/notifications';
import { Clock } from 'lucide-react-native';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useWaterStore } from '../../src/store/useWaterStore';

export default function SettingsScreen() {
	const { reminderInterval, setReminderInterval } = useWaterStore();

	const intervals = [20, 40, 60, 90];

	const handleIntervalChange = async (mins: number) => {
		setReminderInterval(mins);
		await scheduleReminders(mins);
	};

	return (
		<View className="flex-1 bg-white p-6">
			<Text className="text-2xl font-black text-slate-900 mt-10">Notification Settings</Text>

			<View className="mt-8 bg-slate-50 p-6 rounded-[32px] border border-slate-100">
				<View className="flex-row items-center mb-4">
					<Clock
						size={20}
						color="#0ea5e9"
					/>
					<Text className="ml-2 font-bold text-slate-700">Reminder Interval</Text>
				</View>

				<View className="flex-row justify-between">
					{intervals.map((mins) => (
						<Pressable
							key={mins}
							onPress={() => handleIntervalChange(mins)}
							className={`px-4 py-3 rounded-2xl border ${reminderInterval === mins ? 'bg-slate-900 border-slate-900' : 'bg-white border-slate-200'}`}>
							<Text className={`font-bold ${reminderInterval === mins ? 'text-white' : 'text-slate-600'}`}>{mins}m</Text>
						</Pressable>
					))}
				</View>
			</View>
		</View>
	);
}
