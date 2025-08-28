import * as SecureStore from 'expo-secure-store';
import AsyncStorage from "@react-native-async-storage/async-storage"


export const setDataSecureStore = async (key: string, value: string) => {
    await SecureStore.setItemAsync(key, value);
}

export const getDataSecureStore = async (key: string) => {
    return await SecureStore.getItemAsync(key);
}

export const deleteDataSecureStore = async (key: string) => {
    await SecureStore.deleteItemAsync(key);
}

export const setDataAsyncStorage = async (key: string, value: string) => {
    await AsyncStorage.setItem(key, value);
}

export const getDataAsyncStorage = async (key: string) => {
    return await AsyncStorage.getItem(key);
}

export const deleteDataAsyncStorage = async (key: string) => {
    await AsyncStorage.removeItem(key);
}

