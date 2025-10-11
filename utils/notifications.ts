import * as Device from "expo-device"
import * as Notifications from "expo-notifications"
import Constants from "expo-constants";
import {Platform} from "react-native";
export const registerForPushNotificationsAsync = async() => {
    let token;

    if(Device.isDevice){
        const {status: existingStatus} = await Notifications.getPermissionsAsync()

        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
            const {status} = await Notifications.requestPermissionsAsync()
            finalStatus = status;
        }

        if (finalStatus !== 'granted') {
            alert("Failed to register notification permissions");
            return;
        }

        token = (await Notifications.getExpoPushTokenAsync({
            projectId: Constants.expoConfig?.extra?.eas?.projectId
        })).data;
        console.log("Expo push token: ", token)

    }else{
        alert("Must use a physical device for push notifications");
    }

    if(Platform.OS === 'android'){
        await Notifications.setNotificationChannelAsync("default", {
            name: "default",
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#FF231F7C'

        })
    }

return token;
}