import { router } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    // Redirect to the app authentication flow
    router.replace("/(app)/_auth");
  }, []);

  return null;
}
