import FontAwesome from '@expo/vector-icons/FontAwesome';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export {
	// Catch any errors thrown by the Layout component.
	ErrorBoundary,
} from 'expo-router';

export const unstable_settings = {
	// Ensure that reloading on `/modal` keeps a back button present.
	initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

// Initialize Convex client
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!);

export default function RootLayout() {
	// Remove this line
	// SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),

	// Replace with a system font if desired
	const [loaded, error] = useFonts({
		...FontAwesome.font,
	});

	// Expo Router uses Error Boundaries to catch errors in the navigation tree.
	useEffect(() => {
		if (error) throw error;
	}, [error]);

	useEffect(() => {
		if (loaded) {
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	if (!loaded) {
		return null;
	}

	return <RootLayoutNav />;
}

function RootLayoutNav() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<ConvexProvider client={convex}>
				<Stack>
					<Stack screenOptions={{ headerShown: false }} />
					<Stack.Screen name="modal" options={{ presentation: 'modal' }} />
				</Stack>
			</ConvexProvider>
		</GestureHandlerRootView>
	);
}
