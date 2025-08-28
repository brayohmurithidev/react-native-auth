import {DarkTheme, DefaultTheme, ThemeProvider,} from "@react-navigation/native";
import {useFonts} from "expo-font";
import {Slot} from "expo-router";
import {StatusBar} from "expo-status-bar";
import "react-native-reanimated";

import {useColorScheme} from "@/hooks/useColorScheme";
import {AuthProvider} from "@/context/AuthProvider.tsx";
import {useEffect} from "react";
import {GoogleSignin} from "@react-native-google-signin/google-signin";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient();

const googleAuthSetup = async () => {
  await GoogleSignin.configure({
    webClientId:
      "838941442186-qkdhn3p4f8k6aj1qike4ifftmuefb40h.apps.googleusercontent.com",
    offlineAccess: true,
  });

  console.log("response: ", res);
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    googleAuthSetup().then((r) => console.log("res: ...", r));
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
