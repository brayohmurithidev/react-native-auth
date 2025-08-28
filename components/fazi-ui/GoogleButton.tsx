import React from "react";
import {
  GoogleSignin,
  GoogleSigninButton,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import {useMutation} from "@tanstack/react-query";
import API from "@/utils/api.ts";

const GoogleButton = () => {
  const mutation = useMutation({
    mutationFn: async (google_token: string) => {
      const res = await API.post("/auth/google-login", google_token);
      console.log("Google login response: ", res.data);
      return res.data;
    },
    onError: (err) => {
      console.log("Google login error: ", err);
    },
    onSuccess: (data) => {
      console.log("Google login success: ", data);
    },
  });

  const startSignInFlow = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
        console.log("user info: ", response.data);
        const { idToken } = response.data;
        mutation.mutate(idToken);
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

  if (mutation.isPending) console.log("Trying to sign data.....");

  return (
    <GoogleSigninButton
      size={GoogleSigninButton.Size.Wide}
      color={GoogleSigninButton.Color.Dark}
      onPress={startSignInFlow}
      // disabled={isInProgress}
    />
  );
};

export default GoogleButton;
