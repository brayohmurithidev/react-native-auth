import PermissionsModal from "@/components/PermissionsModal";
import { useAuth } from "@/context/AuthProvider";
import { sendPushNotification } from "@/utils/permissions";
import { Button } from '@expo/ui/jetpack-compose';
import { router } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import {registerForPushNotificationsAsync} from "@/utils/notifications";

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const [showPermissions, setShowPermissions] = useState(false);
  // const [expoPushToken, setExpoPushToken] = useState<string | undefined>("");

  // Disable automatic permissions modal for now to debug crashes
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     try {
  //       setShowPermissions(true);
  //     } catch (error) {
  //       console.error('Error showing permissions modal:', error);
  //     }
  //   }, 2000); // Show after 2 seconds to ensure app is ready

  //   return () => clearTimeout(timer);
  // }, []);

  // const handleRequestPushNotification = async () => {
  //   console.log("Push notification request.");
  //   try {
  //     const token = await  registerForPushNotificationsAsync()
  //     console.log("Push notification request", token)
  //     setExpoPushToken(token)
  //   }catch (e) {
  //     console.error(e);
  //   }
  // }

  const handlePermissionsComplete = (results: { pushToken: string | null; location: any }) => {
    console.log('Permission results:', results);
    try {
      setShowPermissions(false);
    } catch (error) {
      console.error('Error setting showPermissions to false:', error);
    }
  };

  const handleTestPushNotification = async () => {
    try {
      // For testing, we'll use a mock token - in real app, you'd get this from the permissions
      const testToken = "ExponentPushToken[test-token]"; // Replace with actual token
      await sendPushNotification(testToken, "Test Notification", "This is a test push notification!");
      Alert.alert("Success", "Push notification sent!");
    } catch (error) {
      console.error('Error sending test notification:', error);
      Alert.alert("Error", "Failed to send push notification");
    }
  };

  // Debug logging
  console.log('Home screen render - showPermissions:', showPermissions);

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace("/(app)/entry");
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Welcome Home! 🏠</Text>
          <Text style={styles.subtitle}>Your profile information</Text>
          
          <View style={styles.userInfo}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Name:</Text>
              <Text style={styles.infoValue}>{user?.name || 'Not provided'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Email:</Text>
              <Text style={styles.infoValue}>{user?.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Verified:</Text>
              <Text style={styles.infoValue}>{user?.is_verified ? 'Yes' : 'No'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Birthday:</Text>
              <Text style={styles.infoValue}>{user?.birthday || 'Not provided'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Gender:</Text>
              <Text style={styles.infoValue}>{user?.gender || 'Not provided'}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Fitness Level:</Text>
              <Text style={styles.infoValue}>{user?.fitness_level || 'Not provided'}</Text>
            </View>
          </View>

          {user?.preferred_workout_types && user.preferred_workout_types.length > 0 && (
            <View style={styles.deviceInfo}>
              <Text style={styles.sectionTitle}>Workout Preferences</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Workout Types:</Text>
                <Text style={styles.infoValue}>{user.preferred_workout_types.join(', ')}</Text>
              </View>
              {user.fitness_goals && user.fitness_goals.length > 0 && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Fitness Goals:</Text>
                  <Text style={styles.infoValue}>{user.fitness_goals.join(', ')}</Text>
                </View>
              )}
              {user.schedule && user.schedule.length > 0 && (
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Schedule:</Text>
                  <Text style={styles.infoValue}>{user.schedule.join(', ')}</Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.buttonGroup}>
            {/*<Button*/}
            {/*    color="#4f46e5"*/}
            {/*    onPress={handleRequestPushNotification}*/}
            {/*    style={styles.permissionsButton}*/}
            {/*>*/}
            {/*  Request Push Notification Permissions*/}
            {/*</Button>*/}
            <Button 
              color="#4f46e5"
              onPress={() => {
                try {
                  console.log('Request Permissions button clicked');
                  setShowPermissions(true);
                } catch (error) {
                  console.error('Error in button click handler:', error);
                }
              }}
              style={styles.permissionsButton}
            >
              Request Permissions
            </Button>
            
            <TouchableOpacity 
              style={styles.testButton}
              onPress={handleTestPushNotification}
            >
              <Text style={styles.testButtonText}>Test Push Notification</Text>
            </TouchableOpacity>
            
            <Button 
              variant="outlined"
              onPress={handleLogout}
            >
              Logout
            </Button>
          </View>
        </View>
      </ScrollView>
      
      <PermissionsModal
        visible={showPermissions}
        onComplete={handlePermissionsComplete}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  userInfo: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  deviceInfo: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  infoLabel: {
    fontSize: 15,
    color: '#6b7280',
    fontWeight: '500',
    flex: 1,
  },
  infoValue: {
    fontSize: 15,
    color: '#111827',
    fontWeight: '400',
    flex: 2,
    textAlign: 'right',
  },
  buttonGroup: {
    marginTop: 32,
    gap: 12,
  },
  permissionsButton: {
    marginBottom: 8,
  },
  testButton: {
    backgroundColor: '#10b981',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  testButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
