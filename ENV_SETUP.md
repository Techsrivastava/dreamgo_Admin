# Environment Setup for Admin Panel

## Issue: Mock Data Showing Instead of Real Data

### Root Cause
The admin panel is showing mock/fallback data for Recent Bookings and Upcoming Tours because:
1. Backend API is not running
2. API URL is not configured
3. No data exists in database

---

## Quick Fix Steps

### Step 1: Create Environment File

Create a file named `.env.local` in the `Open_Admin` directory with:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Step 2: Start Backend Server

```bash
cd Open_Backen
npm start
```

The backend should start on: `http://localhost:5000`

### Step 3: Restart Admin Panel

```bash
cd Open_Admin
# Stop the current server (Ctrl+C)
npm run dev
```

### Step 4: Check Browser Console

Open browser DevTools (F12) and check Console tab for:
```
Recent Bookings Debug: { bookings, loading, error }
Upcoming Tours Debug: { tours, loading, error }
```

---

## Debugging

### Check if Backend is Running

Open in browser: `http://localhost:5000/api/dashboard/stats`

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "overview": { ... },
    "revenue": { ... }
  }
}
```

### Check Recent Bookings API

Open in browser: `http://localhost:5000/api/dashboard/recent-bookings?limit=10`

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "bookingId": "...",
      "customer": { "name": "...", "phone": "..." },
      "package": { "name": "..." },
      "travelDate": "...",
      "amount": 25000,
      "status": "Confirmed"
    }
  ]
}
```

### Check Upcoming Tours API

Open in browser: `http://localhost:5000/api/dashboard/upcoming-tours?limit=5&days=14`

---

## Common Issues

### Issue 1: Backend Not Running
**Symptom**: Console shows network errors
**Solution**: 
```bash
cd Open_Backen
npm start
```

### Issue 2: Port Already in Use
**Symptom**: "Port 5000 is already in use"
**Solution**: 
- Kill the process using port 5000
- Or change port in backend `.env` file

### Issue 3: Empty Database
**Symptom**: API returns `{ success: true, data: [] }`
**Solution**: 
- Add some bookings through admin panel
- Or import sample data

### Issue 4: CORS Error
**Symptom**: Console shows CORS policy error
**Solution**: Backend `server.js` should have:
```javascript
app.use(cors({
  origin: ['http://localhost:3000'],
  credentials: true
}))
```

---

## Expected Behavior

### With Real Data:
- Recent Bookings shows actual database records
- Upcoming Tours shows confirmed bookings with future travel dates
- Customer names, amounts, and dates are from database

### With Mock Data (Current):
- Recent Bookings shows "Rahul Sharma", "Priya Patel", etc.
- Upcoming Tours shows "Char Dham Yatra", "Valley of Flowers Trek", etc.
- Fixed dates like "Mar 15, 2025", "Mar 20, 2025"

---

## Test Data Creation

If database is empty, create test bookings:

### Via Admin Panel:
1. Go to Bookings → Create Booking
2. Fill in details
3. Set status to "Confirmed"
4. Set travel date to future

### Via API (Postman):
```http
POST http://localhost:5000/api/bookings/create
Content-Type: application/json

{
  "customer": "customer_id_here",
  "package": "package_id_here",
  "travelDate": "2025-03-20",
  "amount": 25000,
  "advance": 5000,
  "participants": 2,
  "status": "Confirmed",
  "paymentStatus": "Paid",
  "bookedBy": "Admin"
}
```

---

## Verification Checklist

- [ ] `.env.local` file created in `Open_Admin` directory
- [ ] Backend server running on port 5000
- [ ] Admin panel running on port 3000
- [ ] Browser console shows debug logs
- [ ] API endpoints return data (not errors)
- [ ] Database has bookings and packages

---

## Quick Test

1. **Open Browser Console** (F12)
2. **Navigate to Dashboard** (http://localhost:3000/dashboard)
3. **Check Console Logs**:
   ```
   Recent Bookings Debug: {
     bookings: [...] or null,
     loading: false,
     error: null or {...}
   }
   ```

4. **Check Network Tab**:
   - Look for requests to `/dashboard/recent-bookings`
   - Check if status is 200 OK
   - Check response data

---

## Contact Backend Team

If backend endpoints don't return data:
1. Check `Open_Backen/controllers/dashboardController.js`
2. Verify database connection
3. Check if data exists in MongoDB

---

**Last Updated**: November 10, 2025
**Status**: Debugging in progress
