import { DarkTheme, DefaultTheme, ThemeProvider, } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { queryClient } from "@/api/queryClient";
import { AuthProvider } from "@/context/AuthProvider";
import { useColorScheme } from "@/hooks/useColorScheme";
import { setupGlobalErrorHandler } from '@/utils/crashReporter';
import { debugLog } from '@/utils/debug';
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import { QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";

const googleAuthSetup = async () => {
  await GoogleSignin.configure({
    webClientId:
      "838941442186-qkdhn3p4f8k6aj1qike4ifftmuefb40h.apps.googleusercontent.com",
    offlineAccess: true,
    forceCodeForRefreshToken: true, // Forces account picker
    accountName: '', // Clear any cached account
  });

  console.log("Google Auth configured successfully");
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    // Setup crash reporting
    setupGlobalErrorHandler();
    debugLog('App starting with crash reporting enabled');
    
    // Setup Google Auth
    googleAuthSetup().then((r) => {
      debugLog("Google Auth setup completed", r);
    });
  }, []);

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Slot />
        </AuthProvider>
      </QueryClientProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
