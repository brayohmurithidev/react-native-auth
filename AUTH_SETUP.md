# Authentication Setup

This document describes the authentication setup for the React Native Auth app.

## 🚀 Features

- **Login Screen**: Email/password login with validation
- **Signup Screen**: User registration with password confirmation
- **Google Authentication**: Mock Google sign-in functionality
- **Session Management**: Persistent login using AsyncStorage and SecureStore
- **Navigation**: Automatic routing based on authentication state
- **Mock Data**: Uses mock authentication for development

## 📱 Screens

### Login Screen (`/(app)/index.tsx`)
- Email and password input fields
- Form validation
- Google sign-in button
- Facebook sign-in button (mock)
- Link to signup screen

### Signup Screen (`/(app)/signup.tsx`)
- Full name, email, password, and confirm password fields
- Form validation
- Google sign-up button
- Facebook sign-up button (mock)
- Link to login screen

### Home Screen (`/(app)/(tabs)/index.tsx`)
- Welcome message with user information
- Edit profile button
- Logout functionality
- Progress indicator

## 🔧 Authentication Flow

1. **App Launch**: Redirects to auth guard
2. **Auth Guard**: Checks if user is authenticated
   - If authenticated → Redirect to home screen
   - If not authenticated → Redirect to login screen
3. **Login/Signup**: User authenticates with mock data
4. **Session Storage**: User data and tokens stored securely
5. **Home Screen**: Authenticated user sees personalized content

## 🗄️ Data Storage

- **AsyncStorage**: Stores user profile data
- **SecureStore**: Stores authentication tokens securely
- **Session Persistence**: App remembers login state across restarts

## 🎭 Mock Authentication

The app uses mock authentication data for development:

### Login Credentials
- **Email**: Any valid email format
- **Password**: Minimum 6 characters
- **Mock User**: "John Doe" with provided email

### Google Authentication
- **Mock User**: "Google User" with "user@gmail.com"
- **Simulated Delay**: 1 second for realistic UX

## 🔄 Navigation Structure

```
app/
├── index.tsx (redirects to auth)
├── (app)/
│   ├── _auth.tsx (auth guard)
│   ├── index.tsx (login screen)
│   ├── signup.tsx (signup screen)
│   └── (tabs)/
│       └── index.tsx (home screen)
```

## 🛠️ Usage

1. **Start the app**: The auth guard will check authentication status
2. **Login**: Enter any email and password (6+ characters)
3. **Signup**: Fill out the registration form
4. **Google Auth**: Click Google button for mock Google authentication
5. **Home**: After successful authentication, you'll see the home screen
6. **Logout**: Use the logout button to return to login screen

## 🔐 Security Features

- **Token Management**: Secure storage of authentication tokens
- **Session Validation**: Automatic session restoration on app launch
- **Form Validation**: Client-side validation for all inputs
- **Error Handling**: Proper error messages for failed authentication

## 🚧 Future Enhancements

- Replace mock authentication with real API calls
- Add biometric authentication
- Implement password reset functionality
- Add social login providers (Facebook, Apple)
- Add two-factor authentication
- Implement refresh token rotation

## 📝 Notes

- All authentication is currently mocked for development
- Session data persists across app restarts
- Navigation is handled automatically based on auth state
- The app uses Expo Router for navigation
- TanStack Query is configured for future API integration
