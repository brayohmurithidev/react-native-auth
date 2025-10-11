import { debugLog, logComponentLifecycle, logError } from '@/utils/debug';
import { requestPermissions } from '@/utils/permissions';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, AppState, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PermissionsModalProps {
  visible: boolean;
  onComplete: (results: { pushToken: string | null; location: any }) => void;
}

const PermissionsModal: React.FC<PermissionsModalProps> = ({ visible, onComplete }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isAppActive, setIsAppActive] = useState(true);

  // Enhanced debug logging
  debugLog('PermissionsModal render', { visible, isLoading, isAppActive });
  logComponentLifecycle('PermissionsModal', visible ? 'mount' : 'unmount');

  useEffect(() => {
    const handleAppStateChange = (nextAppState: string) => {
      setIsAppActive(nextAppState === 'active');
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, []);

  // Don't render if not visible - moved after all hooks
  if (!visible) {
    return null;
  }

  const handleRequestPermissions = async () => {
    debugLog('handleRequestPermissions called', { isAppActive, isLoading });
    
    if (!isAppActive) {
      debugLog('App not active, skipping permission request');
      try {
        onComplete({ pushToken: null, location: null });
      } catch (error) {
        logError(error as Error, 'onComplete when app not active');
      }
      return;
    }

    setIsLoading(true);
    
    try {
      debugLog('Starting permission request...');
      const startTime = Date.now();
      const results = await requestPermissions();
      debugLog('Permission request completed', { results, duration: Date.now() - startTime });
      onComplete(results);
    } catch (error) {
      logError(error as Error, 'requestPermissions');
      // Only show alert if app is active
      if (isAppActive) {
        try {
          Alert.alert('Error', 'Failed to request permissions. Please try again.');
        } catch (alertError) {
          logError(alertError as Error, 'Alert.alert');
        }
      }
      // Still call onComplete even on error
      try {
        onComplete({ pushToken: null, location: null });
      } catch (completeError) {
        logError(completeError as Error, 'onComplete after error');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    debugLog('handleSkip called');
    try {
      onComplete({ pushToken: null, location: null });
    } catch (error) {
      logError(error as Error, 'onComplete in handleSkip');
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Enable Permissions</Text>
          <Text style={styles.subtitle}>
            To provide you with the best experience, we'd like to request a few permissions:
          </Text>
          
          <View style={styles.permissionItem}>
            <Text style={styles.permissionTitle}>🔔 Push Notifications</Text>
            <Text style={styles.permissionDescription}>
              Stay updated with important notifications and alerts
            </Text>
          </View>
          
          <View style={styles.permissionItem}>
            <Text style={styles.permissionTitle}>📍 Location</Text>
            <Text style={styles.permissionDescription}>
              Help us provide location-based features and services
            </Text>
          </View>
          
              <View style={styles.buttonGroup}>
                <TouchableOpacity
                  onPress={handleRequestPermissions}
                  disabled={isLoading}
                  style={[styles.primaryButton, isLoading && styles.disabledButton]}
                >
                  {isLoading ? (
                    <View style={styles.loadingContainer}>
                      <ActivityIndicator color="#ffffff" size="small" />
                      <Text style={styles.loadingText}>Requesting...</Text>
                    </View>
                  ) : (
                    <Text style={styles.primaryButtonText}>Enable Permissions</Text>
                  )}
                </TouchableOpacity>
                
                <TouchableOpacity
                  onPress={handleSkip}
                  disabled={isLoading}
                  style={[styles.secondaryButton, isLoading && styles.disabledButton]}
                >
                  <Text style={styles.secondaryButtonText}>Skip for Now</Text>
                </TouchableOpacity>
              </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  permissionItem: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  permissionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  permissionDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  buttonGroup: {
    marginTop: 32,
    gap: 12,
  },
  primaryButton: {
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4f46e5',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  secondaryButton: {
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4f46e5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#4f46e5',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  loadingText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.6,
  },
});

export default PermissionsModal;
