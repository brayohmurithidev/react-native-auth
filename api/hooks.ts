import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from './queryClient';
import { authService, userService } from './services';

// Auth hooks
export const useLogin = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      // Invalidate and refetch auth-related queries
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      // Invalidate and refetch auth-related queries
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
    },
  });
};

export const useRefreshToken = () => {
  return useMutation({
    mutationFn: authService.refreshToken,
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      // Clear all queries on logout
      queryClient.clear();
    },
  });
};

export const useLogoutAll = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.logoutAll,
    onSuccess: () => {
      // Clear all queries on logout
      queryClient.clear();
    },
  });
};

export const useGoogleNative = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.googleNative,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
    },
  });
};

export const useGoogleNativeLogin = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.googleNativeLogin,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
    },
  });
};

export const useGoogleNativeSignup = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.googleNativeSignup,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
    },
  });
};

export const useGoogleAuthUrl = () => {
  return useMutation({
    mutationFn: authService.googleAuthUrl,
  });
};

export const useGoogleCallback = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.googleCallback,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profile });
    },
  });
};

export const useRequestPasswordReset = () => {
  return useMutation({
    mutationFn: authService.requestPasswordReset,
  });
};


export const useVerifyResetCode = () => {
  return useMutation({
    mutationFn: ({ email, resetCode }: { email: string; resetCode: string }) => 
      authService.verifyResetCode(email, resetCode),
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: ({ email, resetCode, newPassword }: { email: string; resetCode: string; newPassword: string }) => 
      authService.resetPassword(email, resetCode, newPassword),
  });
};

// User hooks
export const useUsers = (params?: { page?: number; limit?: number; search?: string }) => {
  return useQuery({
    queryKey: [...queryKeys.users.lists(), params],
    queryFn: () => userService.getUsers(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useUser = (id: number) => {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => userService.getUserById(id),
    enabled: !!id, // Only run query if id is provided
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, userData }: { id: number; userData: any }) => 
      userService.updateUser(id, userData),
    onSuccess: (data, variables) => {
      // Invalidate and refetch user queries
      queryClient.invalidateQueries({ queryKey: queryKeys.users.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: userService.deleteUser,
    onSuccess: (data, id) => {
      // Remove the specific user from cache
      queryClient.removeQueries({ queryKey: queryKeys.users.detail(id) });
      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: queryKeys.users.lists() });
    },
  });
};
