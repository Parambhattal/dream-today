# Dream Today - Testing Guide

## 🧪 How to Test the App

### 1. Access the App

#### Option A: Web Browser (Easiest)
```
https://drive-dream.preview.emergentagent.com
```
Open this URL in your browser to see the web version.

#### Option B: Mobile Device with Expo Go
1. Install **Expo Go** app:
   - iOS: App Store
   - Android: Play Store

2. Scan the QR code (will be displayed in terminal after running `yarn start`)

3. App will open in Expo Go

### 2. Test Authentication

#### Register a New User
1. Open app → You'll see "Dream Today" welcome screen
2. Tap **"Get Started"**
3. Fill in the form:
   - Full Name: `John Doe`
   - Email: `john@example.com`
   - Phone: `+1234567890`
   - Password: `Password123`
   - Confirm Password: `Password123`
4. Tap **"Create Account"**
5. ✅ You should be automatically logged in and see the Home screen

#### Login with Existing User
1. On welcome screen, tap **"Login"**
2. Enter credentials:
   - Email: `john@example.com`
   - Password: `Password123`
3. Tap **"Login"**
4. ✅ You should see the Home screen

### 3. Add Sample Cars (via Appwrite Console)

Since you're using Appwrite, you need to add car data through the Appwrite console:

1. Go to https://cloud.appwrite.io/console
2. Navigate to your project: `68dff295002946a11a84`
3. Go to **Databases** → Your database → `cars_collection`
4. Click **"Add Document"**
5. Add sample car data:

**Sample Car 1:**
```json
{
  "carId": "CAR001",
  "carNumber": "KA-01-AB-1234",
  "model": "Fortuner",
  "brand": "Toyota",
  "year": 2023,
  "status": "available",
  "rentPerDay": 5000,
  "barcode": "TOYFORT2023",
  "image": ""
}
```

**Sample Car 2:**
```json
{
  "carId": "CAR002",
  "carNumber": "KA-05-CD-5678",
  "model": "Swift",
  "brand": "Maruti Suzuki",
  "year": 2022,
  "status": "available",
  "rentPerDay": 1500,
  "barcode": "MARSWI2022",
  "image": ""
}
```

**Sample Car 3:**
```json
{
  "carId": "CAR003",
  "carNumber": "MH-02-EF-9012",
  "model": "Creta",
  "brand": "Hyundai",
  "year": 2024,
  "status": "available",
  "rentPerDay": 3500,
  "barcode": "HYUCRE2024",
  "image": ""
}
```

### 4. Test Car Browsing

1. Open the app (Home tab)
2. ✅ You should see all available cars in a scrollable list
3. Test search:
   - Type "Toyota" in search box
   - ✅ Only Toyota cars should appear
4. Pull down to refresh
   - ✅ Cars list should reload

### 5. Test Car Details

1. Tap on any car card
2. ✅ Car details screen should open showing:
   - Car image (placeholder if no image)
   - Brand, model, year
   - Car number
   - Price per day
   - Features
   - Rental terms
3. ✅ "Book Now" button should be visible

### 6. Test Booking Flow

1. From car details, tap **"Book Now"**
2. Select dates:
   - Start Date: Tomorrow
   - End Date: 3 days from now
3. Enter locations:
   - Pickup: `Airport`
   - Dropoff: `City Center`
4. ✅ Cost should calculate automatically (days × daily rate)
5. Tap **"Confirm Booking"**
6. ✅ Success alert should appear
7. ✅ Navigate to Bookings tab
8. ✅ Your booking should appear with "pending" status

### 7. Test Bookings Management

1. Go to **Bookings** tab
2. ✅ See all your bookings
3. Test filters:
   - Tap "All" - shows all bookings
   - Tap "Active" - shows pending/confirmed/active
   - Tap "History" - shows completed/cancelled
4. Tap on a booking
5. ✅ Booking details screen opens
6. ✅ Try cancelling the booking
7. ✅ Car status should change back to "available"

### 8. Test Profile

1. Go to **Profile** tab
2. ✅ See your profile information
3. Tap **"Edit Profile"**
4. Update information:
   - Add license number
   - Add address
5. Tap **"Save Changes"**
6. ✅ Profile should update successfully

### 9. Test Document Upload

1. Profile tab → **"My Documents"**
2. Tap on any document type (e.g., "Driver's License")
3. Choose:
   - Take Photo (camera)
   - Choose from Gallery
4. ✅ Document should upload
5. ✅ Status should show "pending"

### 10. Test Logout

1. Profile tab → **"Logout"** button
2. Confirm logout
3. ✅ Should return to Welcome screen

## 🐛 Common Issues & Solutions

### Issue: No cars showing
**Solution**: Add cars via Appwrite console (see step 3 above)

### Issue: Can't create account
**Solution**: 
- Check Appwrite console for any errors
- Make sure email is unique
- Password must be 8+ characters

### Issue: Booking fails
**Solution**:
- Ensure car status is "available"
- Check start date is before end date
- Check network connection

### Issue: App won't load
**Solution**:
```bash
cd /app/frontend
sudo supervisorctl restart expo
```

## 📊 Expected Test Results

### After Registration
- User document created in `users_collection`
- User automatically logged in
- Home screen with cars visible

### After Booking
- New document in `rentals_collection`
- Car status changes to "rented"
- Booking appears in Bookings tab

### After Cancellation
- Rental status changes to "cancelled"
- Car status changes back to "available"
- Car becomes bookable again

## 🎯 Testing Checklist

- [ ] User can register
- [ ] User can login
- [ ] Cars are displayed on home screen
- [ ] Search works correctly
- [ ] Car details page opens
- [ ] Booking flow works end-to-end
- [ ] Bookings appear in Bookings tab
- [ ] Booking details can be viewed
- [ ] Bookings can be cancelled
- [ ] Profile can be edited
- [ ] Documents can be uploaded
- [ ] User can logout
- [ ] Navigation works smoothly
- [ ] Pull-to-refresh works
- [ ] Date picker works
- [ ] Images display correctly (or placeholders)

## 🔍 Testing Notes

- Test on both iOS and Android if possible
- Test with different screen sizes
- Test with slow network (to see loading states)
- Test edge cases (empty states, no bookings, etc.)
- Check that all navigation flows work
- Verify all buttons are clickable and responsive

## 📱 QR Code for Testing

After running `yarn start` in `/app/frontend`, you'll see a QR code in the terminal. Scan it with:
- **iOS**: Camera app
- **Android**: Expo Go app

## 🚀 Ready to Test!

The app is fully functional and ready for testing. Start with registration, add some cars via Appwrite, and test the complete booking flow!
