import * as Device from 'expo-device';
import { Platform } from 'react-native';

export const getDeviceInfo = () => {
  return {
    platform: Platform.OS,
    deviceName: Device.deviceName || 'Unknown',
    deviceType: Device.deviceType || 'Unknown',
    osVersion: Device.osVersion || 'Unknown',
    modelName: Device.modelName || 'Unknown',
    brand: Device.brand || 'Unknown',
    isDevice: Device.isDevice,
    timestamp: new Date().toISOString(),
  };
};
