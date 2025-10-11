import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ErrorCardProps {
  message?: string;
  error?: any;
  visible: boolean;
}

const ErrorCard: React.FC<ErrorCardProps> = ({ message, error, visible }) => {
  if (!visible) return null;

  // Extract error message from different possible formats
  const getErrorMessage = () => {
    if (message) return message;
    
    if (error) {
      // Handle Axios error response format
      if (error.response?.data?.detail) {
        const detail = error.response.data.detail;
        if (typeof detail === 'string') {
          return detail;
        }
        if (detail.message) {
          return detail.message;
        }
        if (detail.code && detail.message) {
          return `${detail.code}: ${detail.message}`;
        }
      }
      
      // Handle direct error message
      if (error.message) {
        return error.message;
      }
      
      // Handle string error
      if (typeof error === 'string') {
        return error;
      }
    }
    
    return 'An unexpected error occurred';
  };

  const errorMessage = getErrorMessage();
  if (!errorMessage) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.message}>{errorMessage}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  message: {
    color: '#dc2626',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 20,
  },
});

export default ErrorCard;
