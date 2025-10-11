import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Set up notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export interface PermissionResults {
  pushToken: string | null;
  location: {
    latitude: number | null;
    longitude: number | null;
    accuracy: number | null;
  } | null;
}

export const requestPermissions = async (): Promise<PermissionResults> => {
  console.log('Starting permissions request...');
  
  const results: PermissionResults = {
    pushToken: null,
    location: null,
  };

  try {
    // Request push notification permissions
    console.log('Requesting push notification permissions...');
    
    // Check if device is physical device
    if (!Device.isDevice) {
      console.log('Push notifications require a physical device');
      results.pushToken = null;
    } else {
      // Set up Android notification channel
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF231F7C',
        });
      }

      // Check existing permissions
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus === 'granted') {
        console.log('Push notification permission granted');
        
        try {
          // Get project ID from Expo config
          const projectId = Constants?.expoConfig?.extra?.eas?.projectId ?? Constants?.easConfig?.projectId;
          
          if (!projectId) {
            console.log('Project ID not found, using default Expo push service');
            const pushToken = await Notifications.getExpoPushTokenAsync();
            results.pushToken = pushToken.data;
          } else {
            console.log('Using project ID for push token:', projectId);
            const pushToken = await Notifications.getExpoPushTokenAsync({ projectId });
            results.pushToken = pushToken.data;
          }
          
          console.log('Push token:', results.pushToken);
          console.log('Push token type:', typeof results.pushToken);
          console.log('Push token length:', results.pushToken?.length);
        } catch (tokenError) {
          console.error('Error getting push token:', tokenError);
          results.pushToken = null;
        }
      } else {
        console.log('Push notification permission denied');
      }
    }

    // Request location permissions
    console.log('Requesting location permissions...');
    const { status: locationStatus } = await Location.requestForegroundPermissionsAsync();
    
    if (locationStatus === 'granted') {
      console.log('Location permission granted');
      
      try {
        // Get current location
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        
        results.location = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          accuracy: location.coords.accuracy || 0,
        };
        
        console.log('Location data:', results.location);
      } catch (locationError) {
        console.error('Error getting location:', locationError);
        results.location = null;
      }
    } else {
      console.log('Location permission denied');
    }

  } catch (error) {
    console.error('Error requesting permissions:', error);
    // Return empty results on error to prevent crashes
    return {
      pushToken: null,
      location: null,
    };
  }

  return results;
};

export const requestPushNotifications = async (): Promise<string | null> => {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    
    if (status === 'granted') {
      const pushToken = await Notifications.getExpoPushTokenAsync({
        projectId: 'your-project-id', // Replace with your actual project ID
      });
      
      console.log('Push token:', pushToken.data);
      return pushToken.data;
    }
    
    return null;
  } catch (error) {
    console.error('Error requesting push notifications:', error);
    return null;
  }
};

export const requestLocation = async (): Promise<{ latitude: number; longitude: number; accuracy: number } | null> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status === 'granted') {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      
      const locationData = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy || 0,
      };
      
      console.log('Location data:', locationData);
      return locationData;
    }
    
    return null;
  } catch (error) {
    console.error('Error requesting location:', error);
    return null;
  }
};

// Utility function to send push notifications (like in the example)
export const sendPushNotification = async (expoPushToken: string, title: string = 'Test Notification', body: string = 'This is a test notification') => {
  const message = {
    to: expoPushToken,
    sound: 'default',
    title,
    body,
    data: { someData: 'goes here' },
  };

  try {
    const response = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });

    const result = await response.json();
    console.log('Push notification sent:', result);
    return result;
  } catch (error) {
    console.error('Error sending push notification:', error);
    throw error;
  }
};
