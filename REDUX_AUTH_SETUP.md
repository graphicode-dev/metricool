# Redux Authentication System Setup

This document outlines the complete Redux authentication system that has been implemented in your React application.

## 📁 File Structure

```
src/
├── store/
│   ├── index.ts                 # Redux store configuration
│   └── slices/
│       └── authSlice.ts         # Authentication slice with actions and reducers
├── services/
│   └── authAPI.ts              # API service functions for authentication
├── hooks/
│   ├── index.ts                # Hooks barrel export
│   ├── useAppDispatch.ts       # Typed dispatch hook
│   └── useAppSelector.ts       # Typed selector hook
└── components/auth/
    ├── SignInForm.tsx          # Updated with Redux integration
    └── ResetPasswordForm.tsx   # Updated with Redux integration
```

## 🚀 Features Implemented

### Authentication Actions
- **Login** - User authentication with email/password
- **Register** - User registration
- **Logout** - User logout with token cleanup
- **Forgot Password** - Send password reset email
- **Verify Reset Code** - Verify password reset code
- **Reset Password** - Reset password with code
- **Change Password** - Change password for authenticated users
- **Get Profile** - Fetch user profile data

### State Management
- Loading states for all async operations
- Error handling with user-friendly messages
- Authentication status tracking
- Token management with localStorage persistence

## 🔧 API Endpoints

The system is configured to work with these API endpoints:

```typescript
// Base URL: http://127.0.0.1:8000/api (configurable via .env)
POST /login                 # User login
POST /register             # User registration
POST /logout               # User logout
POST /forgot-password      # Send reset email
POST /forgot-verify-code   # Verify reset code
POST /reset-password       # Reset password
POST /change-password      # Change password
GET  /auth/profile         # Get user profile
POST /refresh-token        # Refresh authentication token
```

## 💻 Usage Examples

### 1. Using Redux in Components

```tsx
import { useAppDispatch, useAppSelector } from '../hooks';
import { loginUser, clearError } from '../store/slices/authSlice';

function LoginComponent() {
  const dispatch = useAppDispatch();
  const { isLoading, error, isAuthenticated } = useAppSelector(state => state.auth);

  const handleLogin = async (email: string, password: string) => {
    const result = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(result)) {
      // Login successful
      navigate('/dashboard');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      {/* Form fields */}
      <button disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}
```

### 2. Protected Routes

```tsx
import { useAppSelector } from '../hooks';
import { Navigate } from 'react-router';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppSelector(state => state.auth);
  
  return isAuthenticated ? children : <Navigate to="/signin" />;
}
```

### 3. Logout Functionality

```tsx
import { useAppDispatch } from '../hooks';
import { logoutUser } from '../store/slices/authSlice';

function LogoutButton() {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return <button onClick={handleLogout}>Logout</button>;
}
```

## 🔐 Security Features

- **Automatic Token Management**: Tokens are stored in localStorage and automatically included in API requests
- **Token Expiration Handling**: Automatic redirect to login on 401 responses
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **State Cleanup**: Proper cleanup of auth state on logout

## ⚙️ Configuration

### Environment Variables

Add to your `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

### API Response Format

The API should return responses in this format:

```typescript
// Login/Register Success Response
{
  user: {
    id: string;
    name: string;
    email: string;
  };
  token: string;
  message?: string;
}

// General API Response
{
  success: boolean;
  data?: any;
  message: string;
}
```

## 🎯 Redux Store Structure

```typescript
interface AuthState {
  user: User | null;           // Current user data
  token: string | null;        // Authentication token
  isLoading: boolean;          // Loading state for async operations
  error: string | null;        // Error messages
  isAuthenticated: boolean;    // Authentication status
}
```

## 🔄 Available Actions

```typescript
// Async Actions
dispatch(loginUser({ email, password }));
dispatch(registerUser({ name, email, password }));
dispatch(forgotPassword(email));
dispatch(verifyResetCode({ email, code }));
dispatch(resetPassword({ email, code, password, password_confirmation }));
dispatch(changePassword({ current_password, password, password_confirmation }));
dispatch(getProfile());
dispatch(logoutUser());

// Sync Actions
dispatch(clearError());        // Clear error messages
dispatch(clearAuth());         // Clear authentication state
```

## 🚨 Error Handling

The system includes comprehensive error handling:

- Network errors are caught and displayed to users
- API errors are extracted from response data
- Loading states prevent multiple simultaneous requests
- Errors are automatically cleared when new actions are dispatched

## 📱 Form Integration

Both `SignInForm` and `ResetPasswordForm` have been updated to use Redux:

- Form submission triggers Redux actions
- Loading states disable form elements during API calls
- Error messages are displayed from Redux state
- Success states redirect users or show confirmation messages

## 🔧 Customization

To extend the authentication system:

1. **Add new actions** to `authSlice.ts`
2. **Add new API endpoints** to `authAPI.ts`
3. **Update the state interface** if needed
4. **Create new form components** following the existing patterns

## 🎉 Ready to Use

The system is now fully configured and ready to use. All authentication forms are connected to Redux, and the API integration is complete. Simply ensure your backend API matches the expected endpoints and response formats.
