import React from 'react';
import { Alert, Button, Text, View } from 'react-native';
import { useLogin, useUsers } from './hooks';

// Example component showing how to use the API hooks
export const ExampleApiUsage: React.FC = () => {
  // Using query hooks
  const { data: users, isLoading: usersLoading, error: usersError } = useUsers();
  // const { data: profile, isLoading: profileLoading } = useProfile();
  
  // Using mutation hooks
  const loginMutation = useLogin();
  
  const handleLogin = async () => {
    try {
      const result = await loginMutation.mutateAsync({
        email: 'user@example.com',
        password: 'password123',
        device_info: JSON.stringify({ device_id: 'example', platform: 'web' })
      });
      Alert.alert('Success', 'Login successful!');
    } catch (error) {
      Alert.alert('Error', 'Login failed');
    }
  };
  
  if (usersLoading) {
    return <Text>Loading...</Text>;
  }
  
  if (usersError) {
    return <Text>Error loading users</Text>;
  }
  
  return (
    <View style={{ padding: 20 }}>
      <Text>API Usage Example</Text>
      
      <Text>Users: {users?.length || 0} users found</Text>
      
      <Button
        title="Login"
        onPress={handleLogin}
        disabled={loginMutation.isPending}
      />
      
      {loginMutation.isPending && <Text>Logging in...</Text>}
    </View>
  );
};

export default ExampleApiUsage;
