# Production Mode

## Current Status
The app is now running in **Production Mode** using real API endpoints.

## Configuration
- All mock data has been removed
- App uses real API server at `http://127.0.0.1:8000/api/v2`
- All endpoints use `/auth/` prefix

## API Server Setup

To run in production mode, you need:

1. **API Server running** on `http://127.0.0.1:8000`
2. **Endpoints available**:
   - `POST /api/v2/auth/login` (application/x-www-form-urlencoded)
   - `POST /api/v2/auth/signup` (application/x-www-form-urlencoded)
   - `POST /api/v2/auth/google/native` (JSON)
   - `POST /api/v2/auth/refresh-token` (JSON)
   - `POST /api/v2/auth/logout` (JSON)
   - `POST /api/v2/auth/logout_all` (JSON)
   - `POST /api/v2/auth/request-reset` (JSON)
   - `POST /api/v2/auth/verify-reset` (JSON)
   - `POST /api/v2/auth/reset-password` (JSON)

## Current API Server Status
- ✅ Server is running on port 8000
- ✅ Login endpoint exists (`/api/v2/auth/login`) - returns 401 for invalid credentials
- ✅ Signup endpoint exists (`/api/v2/auth/signup`) - returns 500 (implementation issue)
- ❓ Google OAuth endpoints need testing
- ✅ All endpoints now use `/auth/` prefix

## Next Steps
1. ✅ Removed all mock data - DONE
2. ✅ Using real API endpoints - DONE
3. ⏳ Test login/signup with real API
4. ⏳ Fix any backend implementation issues (signup returns 500)
5. ⏳ Test Google OAuth endpoints
