import { ConvexProvider, ConvexReactClient } from "convex/react";
import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./global.css";

const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
	unsavedChangesWarning: false,
});

export default function RootLayout() {
	const [fontsLoaded, error] = useFonts({
		"QuickSand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
		"QuickSand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
		"QuickSand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
		"QuickSand-SemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
		"QuickSand-Light": require("../assets/fonts/Quicksand-Light.ttf"),
	});

	useEffect(() => {
		if (error) {
			throw error;
		}
		if (fontsLoaded) {
			SplashScreen.hideAsync();
		}
	}, [fontsLoaded, error]);

	return (
		<ConvexProvider client={convex}>
			<SafeAreaProvider>
				<Stack screenOptions={{ headerShown: false }}>
					<Stack.Screen name="index" />
				</Stack>
			</SafeAreaProvider>
		</ConvexProvider>
	);
}
