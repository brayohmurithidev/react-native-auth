import {
  GoogleSignin,
  GoogleSigninButton,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import * as Device from 'expo-device';
import React from "react";
import { Platform } from "react-native";

interface GoogleButtonProps {
  onPress?: (data: any) => void;
  disabled?: boolean;
}

const GoogleButton = ({ onPress, disabled }: GoogleButtonProps) => {
  const startSignInFlow = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      
      // Clear any cached authentication state
      try {
        await GoogleSignin.signOut();
        await GoogleSignin.revokeAccess();
      } catch (clearError) {
        // Ignore clear errors (user might not be signed in)
        console.log("Clear auth state error (ignored):", clearError);
      }
      
      // Configure sign in to show account picker
      const response = await GoogleSignin.signIn();
      
      if (isSuccessResponse(response)) {
        console.log("user info: ", response.data);
        const { idToken, user } = response.data;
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
        
        // Call the parent's onPress with the Google OAuth data
        if (onPress) {
          onPress({
            id_token: idToken,
            access_token: '', // Google Sign-In doesn't provide access token by default
            user_info: user,
            device_info: deviceInfo,
          });
        }
      } else {
        console.log("Sign in cancelled: ", response);
      }
    } catch (e) {
      if (isErrorWithCode(e)) {
        switch (e.code) {
          case statusCodes.IN_PROGRESS:
            console.log("Sign in in progress");
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            console.log("Play services not available or outdated");
            break;
          default:
            console.log("Some other error occurred: ", e);
        }
      } else {
        console.log("Some other error occurred: ", e);
      }
    }
  };

  return (
    <GoogleSigninButton
      size={GoogleSigninButton.Size.Wide}
      color={GoogleSigninButton.Color.Dark}
      onPress={startSignInFlow}
      disabled={disabled}
    />
  );
};

export default GoogleButton;
