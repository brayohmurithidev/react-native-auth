import { Button } from "@expo/ui/jetpack-compose";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EntryScreen = () => {
  const handleLogin = () => {
    router.push("/(app)/login");
  };

  const handleSignup = () => {
    router.push("/(app)/signup");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to</Text>
          <Text style={styles.appTitle}>MyApp</Text>
          <Text style={styles.subtitle}>Your journey starts here</Text>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            color="#4f46e5"
            onPress={handleLogin}
            style={[styles.button, styles.loginButton]}
          >
            Login
          </Button>
          
          <Button
            color="#10b981"
            onPress={handleSignup}
            style={[styles.button, styles.signupButton]}
          >
            Sign Up
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  header: {
    alignItems: "center",
    marginBottom: 80,
  },
  title: {
    fontSize: 20,
    color: "#6b7280",
    marginBottom: 12,
    fontWeight: "500",
  },
  appTitle: {
    fontSize: 42,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 24,
  },
  buttonContainer: {
    width: "100%",
    gap: 12,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loginButton: {
    // Button text will be white due to the color prop
  },
  signupButton: {
    // Button text will be white due to the color prop
  },
});

export default EntryScreen;
