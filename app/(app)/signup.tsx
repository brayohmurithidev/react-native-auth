import { useGoogleNativeSignup, useRegister } from "@/api/hooks";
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
const signupSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], "Passwords must match")
    .required("Confirm password is required"),
  dob: Yup.string()
    .required("Date of birth is required"),
});

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  dob: string;
}

const Signup = () => {
  const { login } = useAuth();
  const signupMutation = useRegister();
  const googleMutation = useGoogleNativeSignup();

  const handleSignup = async (values: SignupFormValues) => {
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
      const result = await signupMutation.mutateAsync({
        email: values.email,
        password: values.password,
        name: values.name,
        birthday: values.dob,
        device_info: deviceInfo,
      });
      
      console.log('Signup result:', result);
      
      // Extract user data and tokens from the new API response format
      const { user, access_token, refresh_token } = result;
      
      // Store tokens and user data
      await login(user, access_token, refresh_token);
      
      // Navigate to home screen (permissions will be shown there)
      router.replace("/(app)/(tabs)");
    } catch (error) {
      console.error("Signup error:", error);
    }
  };

  const handleGoogleSignup = async (googleData: any) => {
    try {
      const result = await googleMutation.mutateAsync(googleData);
      
      console.log('Google signup result:', result);
      
      // Extract user data and tokens from the new API response format
      const { user, access_token, refresh_token } = result;
      
      // Store tokens and user data
      await login(user, access_token, refresh_token);
      
      // Navigate to home screen (permissions will be shown there)
      router.replace("/(app)/(tabs)");
    } catch (error) {
      console.error("Google signup failed:", error);
    }
  };

  const handleAppleSignup = async () => {
    try {
      // Mock Apple signup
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
      console.error("Apple signup failed:", error);
    }
  };


  return (
    <>
      <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Create Account 🚀</Text>
        <Text style={styles.subtitle}>Sign up to get started</Text>

        <Formik
          initialValues={{
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            dob: "",
          }}
          validationSchema={signupSchema}
          onSubmit={handleSignup}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
            <>
              <TextField
                label="Full Name"
                value={values.name}
                onChangeText={handleChange('name')}
                placeholder="Enter your full name"
                autoCapitalize="words"
                error={touched.name && errors.name ? errors.name : undefined}
              />

              <TextField
                label="Email"
                value={values.email}
                onChangeText={handleChange('email')}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                error={touched.email && errors.email ? errors.email : undefined}
              />

              <TextField
                label="Date of Birth"
                value={values.dob}
                onChangeText={handleChange('dob')}
                placeholder="YYYY-MM-DD"
                keyboardType="default"
                error={touched.dob && errors.dob ? errors.dob : undefined}
              />

              <PasswordInput
                label="Password"
                value={values.password}
                onChangeText={handleChange('password')}
                placeholder="Enter your password"
                error={touched.password && errors.password ? errors.password : undefined}
              />

              <PasswordInput
                label="Confirm Password"
                value={values.confirmPassword}
                onChangeText={handleChange('confirmPassword')}
                placeholder="Confirm your password"
                error={touched.confirmPassword && errors.confirmPassword ? errors.confirmPassword : undefined}
              />

              <ErrorCard 
                error={signupMutation.error} 
                visible={!!signupMutation.error} 
              />

              <View style={styles.buttonGroup}>
                <Button
                  color="#4f46e5"
                  onPress={handleSubmit}
                  disabled={signupMutation.isPending}
                >
                  {signupMutation.isPending ? "Creating Account..." : "Sign Up"}
                </Button>
                
                <GoogleButton onPress={handleGoogleSignup} disabled={signupMutation.isPending} />
                
                <ErrorCard 
                  error={googleMutation.error} 
                  visible={!!googleMutation.error} 
                />
                
                <Button 
                  color="#1d1d1f"
                  onPress={handleAppleSignup}
                  disabled={signupMutation.isPending}
                >
                  Sign Up With Apple
                </Button>
              </View>
            </>
          )}
        </Formik>

        <View style={styles.loginLink}>
          <Text style={styles.loginText}>
            Already have an account?{" "}
            <Text 
              style={styles.loginLinkText}
              onPress={() => router.push("/(app)/login")}
            >
              Login
            </Text>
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
    paddingVertical: 20,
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
  loginLink: {
    marginTop: 32,
    alignItems: "center",
  },
  loginText: {
    fontSize: 15,
    color: "#6b7280",
    lineHeight: 22,
  },
  loginLinkText: {
    color: "#4f46e5",
    fontWeight: "600",
  },
});

export default Signup;