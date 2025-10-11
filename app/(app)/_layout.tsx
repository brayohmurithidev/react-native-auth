import { Stack } from "expo-router";

const AppLayout = () => {
    return (
        <>
            <Stack>
                <Stack.Screen name="_auth" options={{ headerShown: false }} />
                <Stack.Screen name="entry" options={{ headerShown: false }} />
                <Stack.Screen name="login" options={{ headerShown: false }} />
                <Stack.Screen name="signup" options={{ headerShown: false }} />
                <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack>
        </>
    );
};

export default AppLayout;
