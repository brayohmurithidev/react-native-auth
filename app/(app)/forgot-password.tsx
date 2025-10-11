import { useRequestPasswordReset } from "@/api/hooks";
import ErrorCard from "@/components/ErrorCard";
import { TextField } from "@/components/fazi-ui/TextField";
import { Button } from "@expo/ui/jetpack-compose";
import { router } from "expo-router";
import { Formik } from "formik";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";

// Validation schema
const forgotPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
});

interface ForgotPasswordFormValues {
  email: string;
}

const ForgotPassword = () => {
  const requestResetMutation = useRequestPasswordReset();

  const handleRequestReset = async (values: ForgotPasswordFormValues) => {
    try {
      await requestResetMutation.mutateAsync(values.email);
      // Show success message or navigate to verification screen
      alert("Reset code sent to your email. Please check your inbox.");
    } catch (error) {
      console.error("Password reset request error:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.title}>Forgot Password? 🔒</Text>
        <Text style={styles.subtitle}>Enter your email to receive a reset code</Text>

        <Formik
          initialValues={{
            email: "",
          }}
          validationSchema={forgotPasswordSchema}
          onSubmit={handleRequestReset}
        >
          {({ handleChange, handleSubmit, values, errors, touched }) => (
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

              <ErrorCard 
                message={requestResetMutation.error?.message || ""} 
                visible={!!requestResetMutation.error} 
              />

              <View style={styles.buttonGroup}>
                <Button
                  color="#4f46e5"
                  onPress={handleSubmit}
                  disabled={requestResetMutation.isPending}
                >
                  {requestResetMutation.isPending ? "Sending..." : "Send Reset Code"}
                </Button>
              </View>
            </>
          )}
        </Formik>

        <View style={styles.loginLink}>
          <Text style={styles.loginText}>
            Remember your password?{" "}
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

export default ForgotPassword;
