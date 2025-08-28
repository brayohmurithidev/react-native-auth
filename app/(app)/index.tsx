import {StyleSheet, Text, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {Button} from "@expo/ui/jetpack-compose";
import {useState} from "react";
import {TextField} from "@/components/fazi-ui/TextField.tsx";
import {PasswordInput} from "@/components/fazi-ui/PasswordInput.tsx";
import GoogleButton from "@/components/fazi-ui/GoogleButton.tsx";
import {useMutation} from "@tanstack/react-query";
import API from "@/utils/api.ts";

const Login = () => {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const mutation = useMutation({
    mutationFn: async (email: string, password: string) => {
      const res = await API.post("/auth/login", { email, password });
      return res.data;
    },
    onError: error => {
      console.log("Login error: ", error)
    },
    onSuccess: data => {
      console.log("Login successfull: ", data)
    }
  });

  const handleLogin = async () => {
    if (email.trim() === "" || password.trim() === "") {
      alert("Please enter your email and password");
    } else {
      mutation.mutate(email, password);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          error={
            email && !email.includes("@")
              ? "Please enter a valid email"
              : undefined
          }
        />

        <PasswordInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          error={
            password && password.length < 6
              ? "Password must be at least 6 characters"
              : undefined
          }
        />

        <View style={styles.buttonGroup}>
          <Button
            color="#4f46e5"
            onPress={handleLogin}
            disabled={mutation.isPending}
          >
            Login
          </Button>
          <GoogleButton />
          <Button color="#1877f2">Login With Facebook</Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: "#fff",
  },
  inner: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
    color: "#111",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 32,
    textAlign: "center",
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  buttonGroup: {
    marginTop: 24,
    gap: 12,
  },
  passwordWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    position: "absolute",
    right: 12,
  },
  // loginBtn: {
  //     backgroundColor: "#4f46e5", // Indigo
  //     borderRadius: 12,
  //     paddingVertical: 14,
  // },
  // googleBtn: {
  //     backgroundColor: "#db4437", // Google red
  //     borderRadius: 12,
  //     paddingVertical: 14,
  // },
  // fbBtn: {
  //     backgroundColor: "#1877f2", // Facebook blue
  //     borderRadius: 12,
  //     paddingVertical: 14,
  // },
});

export default Login;
