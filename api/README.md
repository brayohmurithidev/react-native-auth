# API Configuration

This folder contains the API configuration and utilities for the React Native Auth app.

## Structure

- `api.ts` - Axios configuration with base URL and interceptors
- `queryClient.ts` - TanStack Query client configuration and query keys
- `services.ts` - API service functions for different endpoints
- `hooks.ts` - React Query hooks for data fetching and mutations
- `QueryProvider.tsx` - React Query provider component
- `index.ts` - Main exports

## Usage

### Basic API Calls

```typescript
import { apiClient } from '@/api';

// Make a GET request
const response = await apiClient.get('/users');

// Make a POST request
const response = await apiClient.post('/auth/login', { email, password });
```

### Using React Query Hooks

```typescript
import { useUsers, useLogin, useProfile } from '@/api/hooks';

function MyComponent() {
  // Query hook for fetching data
  const { data: users, isLoading, error } = useUsers();
  
  // Mutation hook for login
  const loginMutation = useLogin();
  
  // Profile query
  const { data: profile } = useProfile();
  
  const handleLogin = async (credentials) => {
    try {
      await loginMutation.mutateAsync(credentials);
      // Handle success
    } catch (error) {
      // Handle error
    }
  };
  
  return (
    // Your component JSX
  );
}
```

### Adding New API Endpoints

1. Add the service function in `services.ts`:
```typescript
export const newService = {
  getData: async () => {
    const response = await apiClient.get('/new-endpoint');
    return response.data;
  },
};
```

2. Add query keys in `queryClient.ts`:
```typescript
export const queryKeys = {
  // ... existing keys
  newData: ['newData'] as const,
};
```

3. Create hooks in `hooks.ts`:
```typescript
export const useNewData = () => {
  return useQuery({
    queryKey: queryKeys.newData,
    queryFn: newService.getData,
  });
};
```

## Configuration

The API base URL is configured as `http://127.0.0.1:8000/api/v2` in `api.ts`. You can modify this URL as needed for different environments.

## Authentication

The axios instance is configured with request interceptors to automatically add authentication tokens. Uncomment and modify the interceptor code in `api.ts` to implement your authentication strategy.
