import React, { useMemo } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { Undo } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

/**
 * SMART GREETING LOGIC
 */
const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good Morning", emoji: "🌅" };
    if (hour < 17) return { text: "Good Afternoon", emoji: "☀️" };
    if (hour < 21) return { text: "Good Evening", emoji: "🌆" };
    return { text: "Good Night", emoji: "🌙" };
};

export default function HomeHeader({ name, reminderInterval, onUndo }) {
    const greeting = useMemo(() => getGreeting(), []);

    const handleUndoWithHaptic = () => {
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        onUndo();
    };

    return (
        <View className="pt-8 pb-6 flex-row justify-between items-center">
            <View>
                <Text className="text-[#5D6B8F] text-sm font-medium">
                    {greeting.text} {greeting.emoji}
                </Text>
                <Text className="text-[#2D3142] text-2xl font-black">
                    Hi, {name}
                </Text>
                <View className="flex-row items-center mt-2 opacity-60">
                    <View className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
                    <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                        Smart Reminders Active ({reminderInterval}m)
                    </Text>
                </View>
            </View>

            <Pressable
                onPress={handleUndoWithHaptic}
                className="bg-white p-4 rounded-2xl shadow-sm active:scale-90 border border-slate-100"
            >
                <Undo size={22} color="#5D6B8F" />
            </Pressable>
        </View>
    );
}
