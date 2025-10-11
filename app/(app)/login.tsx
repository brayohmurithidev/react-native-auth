import { useGoogleNativeLogin, useLogin } from "@/api/hooks";
import ErrorCard from "@/components/ErrorCard";
import GoogleButton from "@/components/fazi-ui/GoogleButton";
import { PasswordInput } from "@/components/fazi-ui/PasswordInput";
import { TextField } from "@/components/fazi-ui/TextField";
import { useAuth } from "@/context/AuthProvider";
import { Button } from "@expo/ui/jetpack-compose";
import * as Device from 'expo-device';
import { router } from "expo-router";
import { Formik } from "formik";
import { Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";

// Validation schema
const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

interface LoginFormValues {
  email: string;
  password: string;
}

const Login = () => {
  const { login } = useAuth();
  const loginMutation = useLogin();
  const googleMutation = useGoogleNativeLogin();

  const handleLogin = async (values: LoginFormValues) => {
    try {
      const deviceInfo = {
        model: Device.modelName || 'Unknown',
        os: Platform.OS,
        osVersion: Device.osVersion || 'Unknown',
        deviceName: Device.deviceName || 'Unknown',
        deviceType: Device.deviceType || 'Unknown',
        brand: Device.brand || 'Unknown',
        isDevice: Device.isDevice,
        timestamp: new Date().toISOString(),
      };
      const result = await loginMutation.mutateAsync({
        email: values.email,
        password: values.password,
        device_info: deviceInfo,
      });
      
      console.log('Login result:', result);
      
      // Extract user data and tokens from the new API response format
      const { user, access_token, refresh_token } = result;
      
      // Store tokens and user data
      await login(user, access_token, refresh_token);
      
      // Navigate to home screen (permissions will be shown there)
      router.replace("/(app)/(tabs)");
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const handleGoogleLogin = async (googleData: any) => {
    try {
      const result = await googleMutation.mutateAsync(googleData);
      
      console.log('Google login result:', result);
      
      // Extract user data and tokens from the new API response format
      const { user, access_token, refresh_token } = result;
      
      // Store tokens and user data
      await login(user, access_token, refresh_token);
      
      // Navigate to home screen (permissions will be shown there)
      router.replace("/(app)/(tabs)");
    } catch (error) {
      console.error("Google login failed:", error);
    }
  };

  const handleAppleLogin = async () => {
    try {
      // Mock Apple login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser = {
        id: "apple_user_" + Date.now(),
        email: "user@icloud.com",
        is_verified: true,
        name: "Apple User",
        avatar: "https://example.com/apple-avatar.jpg",
        about: "Apple user",
        gender: "other",
        birthday: "1990-01-01",
        fitness_level: "Beginner",
        preferred_workout_types: [],
        fitness_goals: [],
        schedule: [],
        latitude: undefined,
        longitude: undefined,
      };
      
      const mockToken = "apple_token_" + Date.now();
      const mockRefreshToken = "apple_refresh_token_" + Date.now();
      
      await login(mockUser, mockToken, mockRefreshToken);
      
      // Navigate to home screen (permissions will be shown there)
      router.replace("/(app)/(tabs)");
    } catch (error) {
      console.error("Apple login failed:", error);
    }
  };


  return (
    <>
      <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          validationSchema={loginSchema}
          onSubmit={handleLogin}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <>
              <TextField
                label="Email"
                value={values.email}
                onChangeText={handleChange('email')}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                error={touched.email && errors.email ? errors.email : undefined}
              />

              <PasswordInput
                label="Password"
                value={values.password}
                onChangeText={handleChange('password')}
                placeholder="Enter your password"
                error={touched.password && errors.password ? errors.password : undefined}
              />

              <ErrorCard 
                error={loginMutation.error} 
                visible={!!loginMutation.error} 
              />

              <View style={styles.buttonGroup}>
                <Button
                  color="#4f46e5"
                  onPress={handleSubmit}
                  disabled={loginMutation.isPending}
                >
                  {loginMutation.isPending ? "Logging in..." : "Login"}
                </Button>
                
                <GoogleButton onPress={handleGoogleLogin} disabled={loginMutation.isPending} />
                
                <ErrorCard 
                  error={googleMutation.error} 
                  visible={!!googleMutation.error} 
                />
                
                <Button 
                  color="#1d1d1f"
                  onPress={handleAppleLogin}
                  disabled={loginMutation.isPending}
                >
                  Login With Apple
                </Button>
              </View>
            </>
          )}
        </Formik>

        <View style={styles.signupLink}>
          <Text style={styles.signupText}>
            Don't have an account?{" "}
            <Text 
              style={styles.signupLinkText}
              onPress={() => router.push("/(app)/signup")}
            >
              Sign Up
            </Text>
          </Text>
          <Text 
            style={[styles.signupText, styles.forgotPasswordText]}
            onPress={() => router.push("/(app)/forgot-password")}
          >
            Forgot Password?
          </Text>
        </View>
        </View>
      </SafeAreaView>
    </>
  );
  };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: "#fafafa",
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
    color: "#111827",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    marginBottom: 40,
    textAlign: "center",
    lineHeight: 24,
  },
  buttonGroup: {
    marginTop: 32,
    gap: 16,
  },
  signupLink: {
    marginTop: 32,
    alignItems: "center",
  },
  signupText: {
    fontSize: 15,
    color: "#6b7280",
    lineHeight: 22,
  },
  signupLinkText: {
    color: "#4f46e5",
    fontWeight: "600",
  },
  forgotPasswordText: {
    marginTop: 12,
    textAlign: "center",
  },
});

export default Login;
