import { ArrowUpCircleIcon, House, Settings } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function MyTabBar({ state, descriptors, navigation }: any) {
	const insets = useSafeAreaInsets();

	return (
		// Container se 'bottom' aur 'left/right' absolute hata diya gaya hai
		<View style={[styles.container, { paddingBottom: insets.bottom || 15 }]}>
			<View style={styles.tabBar}>
				{state.routes.map((route: any, index: number) => {
					const isFocused = state.index === index;

					const onPress = () => {
						const event = navigation.emit({
							type: 'tabPress',
							target: route.key,
							canPreventDefault: true,
						});

						if (!isFocused && !event.defaultPrevented) {
							navigation.navigate(route.name);
						}
					};

					const renderIcon = (color: string) => {
						if (route.name === 'index')
							return (
								<House
									size={24}
									color={color}
								/>
							);

						if (route.name === 'settings')
							return (
								<Settings
									size={24}
									color={color}
								/>
							);
						if (route.name === 'streek')
							return (
								<ArrowUpCircleIcon
									size={24}
									color={color}
								/>
							);
						return null;
					};

					return (
						<Pressable
							key={route.key}
							onPress={onPress}
							style={styles.tabItem}>
							{renderIcon(isFocused ? '#FF8B8B' : '#94A3B8')}
						</Pressable>
					);
				})}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: '#F1F4FF', // Screen background se match
		paddingHorizontal: 20,
		paddingTop: 10,
	},
	tabBar: {
		flexDirection: 'row',
		backgroundColor: 'white',
		width: '100%',
		height: 65, // Image jaisa standard height
		borderRadius: 25, // Rounded corners like your design
		alignItems: 'center',
		justifyContent: 'space-around',
		// Soft Shadow for depth
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.05,
		shadowRadius: 10,
		elevation: 2,
	},
	tabItem: {
		// flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
	},
});
