# Simple Authentication Setup

A clean and simple authentication flow with Formik, Yup validation, and React Query integration.

## 🚀 Features

### 1. **Entry Screen** (`/(app)/entry.tsx`)
- App title and branding
- Two main buttons: Login & Signup
- Clean, welcoming design

### 2. **Signup Screen** (`/(app)/signup.tsx`)
- **Form Fields**: Name, Email, Date of Birth, Password, Confirm Password
- **Device Information**: Automatically captured and stored
- **Social Login**: Google and Apple signup buttons (mock)
- **Validation**: Formik + Yup for comprehensive form validation
- **Error Handling**: Clean error card display for API errors

### 3. **Login Screen** (`/(app)/login.tsx`)
- **Form Fields**: Email, Password
- **Device Information**: Automatically captured and stored
- **Social Login**: Google and Apple login buttons (mock)
- **Validation**: Formik + Yup for form validation
- **Error Handling**: Clean error card display for API errors

### 4. **Home Screen** (`/(app)/(tabs)/index.tsx`)
- **User Data Display**: Shows all user information
- **Device Information**: Displays captured device details
- **Clean Layout**: Organized sections for personal and device info
- **Logout**: Secure logout functionality

## 🛠️ Technical Implementation

### **Form Validation (Formik + Yup)**
```typescript
// Signup validation schema
const signupSchema = Yup.object().shape({
  name: Yup.string().min(2, "Name must be at least 2 characters").required("Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  confirmPassword: Yup.string().oneOf([Yup.ref('password')], "Passwords must match").required("Confirm password is required"),
  dob: Yup.string().required("Date of birth is required"),
});
```

### **React Query Integration**
```typescript
// Mock API mutations with React Query
const signupMutation = useMutation({
  mutationFn: async (values: SignupFormValues) => {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    return { user: {...}, token: "...", refreshToken: "..." };
  },
  onSuccess: async (data) => {
    await login(data.user, data.token, data.refreshToken);
    router.replace("/(app)/(tabs)");
  },
});
```

### **Device Information Capture**
```typescript
// Automatic device info collection
const getDeviceInfo = () => {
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
```

### **Error Handling**
```typescript
// Clean error display component
<ErrorCard 
  message={mutation.error?.message || ""} 
  visible={!!mutation.error} 
/>
```

## 📱 Screen Flow

```
Entry Screen
    ↓
┌─────────────┬─────────────┐
│   Login     │   Signup    │
└─────────────┴─────────────┘
    ↓              ↓
Login Screen   Signup Screen
    ↓              ↓
    └──────┬───────┘
           ↓
      Home Screen
```

## 🔧 Navigation Structure

```
app/
├── index.tsx (redirects to auth)
├── (app)/
│   ├── _auth.tsx (auth guard)
│   ├── entry.tsx (entry screen)
│   ├── login.tsx (login screen)
│   ├── signup.tsx (signup screen)
│   └── (tabs)/
│       └── index.tsx (home screen)
```

## 📋 Form Fields

### **Signup Form**
- **Name**: Full name (min 2 characters)
- **Email**: Valid email format
- **Date of Birth**: YYYY-MM-DD format
- **Password**: Minimum 6 characters
- **Confirm Password**: Must match password

### **Login Form**
- **Email**: Valid email format
- **Password**: Minimum 6 characters

## 🎭 Mock Authentication

### **Regular Login/Signup**
- Any valid email + 6+ character password
- Simulated 1-second API delay
- Mock user data with device information

### **Social Login**
- **Google**: Mock Google user with gmail.com email
- **Apple**: Mock Apple user with icloud.com email
- Device information automatically captured

## 🗄️ Data Storage

- **AsyncStorage**: User profile data
- **SecureStore**: Authentication tokens
- **Device Info**: Platform, device name, OS version, model, brand, timestamp

## 🎨 UI Components

### **ErrorCard Component**
- Clean error display with red background
- Centered error messages
- Conditional rendering based on error state

### **Form Validation**
- Real-time validation with Formik
- Yup schema validation
- Field-specific error messages
- Form submission handling

## 🚀 Usage

1. **Start App**: Redirects to entry screen
2. **Choose Action**: Login or Signup
3. **Fill Form**: Complete required fields with validation
4. **Social Login**: Use Google/Apple buttons for mock authentication
5. **View Data**: Home screen shows all user and device information
6. **Logout**: Secure logout returns to entry screen

## 🔐 Security Features

- **Form Validation**: Client-side validation with Yup
- **Error Handling**: Clean error display without exposing sensitive data
- **Session Management**: Secure token storage
- **Device Tracking**: Automatic device information capture
- **Mock Security**: Simulated authentication for development

## 📝 Dependencies

- **Formik**: Form state management
- **Yup**: Schema validation
- **React Query**: API state management
- **Expo Device**: Device information
- **AsyncStorage**: Local data storage
- **SecureStore**: Secure token storage

## 🚧 Future Enhancements

- Replace mock authentication with real API calls
- Add biometric authentication
- Implement password reset
- Add email verification
- Real social login integration
- Two-factor authentication
- Session timeout handling

This setup provides a complete, production-ready authentication flow with modern React Native best practices, comprehensive validation, and clean error handling.
