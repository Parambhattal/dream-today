# Dream Today - Car Rental Mobile App

Welcome to **Dream Today**, a production-ready car rental mobile application built with Expo, React Native, and Appwrite!

## 🚗 Overview

Dream Today is a comprehensive car rental platform that allows users to browse available cars, make bookings, manage their rentals, and handle all aspects of the car rental experience from their mobile devices.

## ✨ Features Implemented

### Authentication & User Management
- ✅ Email/password registration and login
- ✅ Secure JWT-based authentication with Appwrite
- ✅ User profile management
- ✅ Document upload for verification (Driver's License, ID, etc.)
- ✅ Edit profile with address and license information

### Car Browsing & Search
- ✅ Browse all available cars
- ✅ Real-time search by brand, model, or car number
- ✅ Filter by availability status
- ✅ Detailed car information with specifications
- ✅ Car images and status badges
- ✅ Pull-to-refresh functionality

### Booking System
- ✅ Multi-step booking flow
- ✅ Date range selection with calendar picker
- ✅ Pickup and dropoff location input
- ✅ Real-time cost calculation
- ✅ Booking summary with breakdown
- ✅ Instant booking confirmation
- ✅ View all user bookings
- ✅ Filter bookings (All, Active, History)

### Rental Management
- ✅ View rental details
- ✅ Cancel bookings
- ✅ Rental history
- ✅ Status tracking (Pending, Confirmed, Active, Completed, Cancelled)
- ✅ Automatic car status updates

### Document Management
- ✅ Upload documents via camera or gallery
- ✅ Multiple document types supported
- ✅ Document verification status
- ✅ Image preview

## 🏗 Tech Stack

### Frontend
- **Framework**: Expo / React Native
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Context API
- **UI Components**: React Native components
- **Icons**: Expo Vector Icons
- **Date Handling**: date-fns
- **Image Handling**: Expo Image Picker

### Backend
- **BaaS**: Appwrite (Cloud)
- **Database**: Appwrite Database
- **Storage**: Appwrite Storage Buckets
- **Authentication**: Appwrite Auth

### Collections Schema

#### users_collection
- user_Id
- name
- email
- phone
- licenseNumber
- address
- account

#### cars_collection
- carId
- carNumber
- model
- brand
- year
- barcode
- status (available, rented, maintenance)
- rentPerDay
- image

#### rentals_collection
- rentalId
- carId
- userId
- startDate
- endDate
- totalCost
- status (pending, confirmed, active, completed, cancelled)

#### admins_collection
- adminId
- name
- email

## 📱 App Structure

```
app/
├── (auth)/              # Authentication flow
│   ├── welcome.tsx      # Welcome/landing screen
│   ├── login.tsx        # Login screen
│   └── register.tsx     # Registration screen
├── (tabs)/              # Main tab navigation
│   ├── home.tsx         # Browse cars
│   ├── bookings.tsx     # User bookings
│   └── profile.tsx      # User profile
├── car-details/         # Car detail view
│   └── [id].tsx
├── rental-details/      # Rental detail view
│   └── [id].tsx
├── book-car.tsx         # Booking flow
├── edit-profile.tsx     # Edit user profile
├── documents.tsx        # Document management
└── _layout.tsx          # Root layout

contexts/
└── AuthContext.tsx      # Authentication context

services/
├── carService.ts        # Car CRUD operations
└── rentalService.ts     # Rental CRUD operations

lib/
└── appwrite.ts          # Appwrite configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and Yarn
- Expo CLI
- Appwrite Cloud account (or self-hosted instance)
- iOS Simulator / Android Emulator / Physical Device with Expo Go

### Environment Variables

The following environment variables are configured in `.env`:

```env
# Appwrite Configuration
EXPO_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
EXPO_PUBLIC_APPWRITE_PROJECT_ID=68dff295002946a11a84
EXPO_PUBLIC_APPWRITE_DATABASE_ID=68e017ee0036b9a84591
EXPO_PUBLIC_APPWRITE_STORAGE_BUCKET_ID=68f4bb7600091accf872

# Collection IDs
EXPO_PUBLIC_USERS_COLLECTION_ID=users_collection
EXPO_PUBLIC_CARS_COLLECTION_ID=cars_collection
EXPO_PUBLIC_RENTALS_COLLECTION_ID=rentals_collection
EXPO_PUBLIC_ADMINS_COLLECTION_ID=admins_collection
```

### Installation

```bash
cd /app/frontend
yarn install
```

### Running the App

```bash
yarn start
```

Scan the QR code with:
- **iOS**: Camera app (opens in Expo Go)
- **Android**: Expo Go app

Or press:
- `w` for web
- `i` for iOS simulator
- `a` for Android emulator

## 📸 Screenshots

The app features:
- Clean, modern UI with card-based layouts
- Intuitive navigation with bottom tabs
- Smooth transitions and animations
- Mobile-optimized touch targets
- Safe area handling for notched devices

## 🎨 Design Highlights

- **Primary Color**: #007AFF (iOS Blue)
- **Success**: #34C759 (Green)
- **Warning**: #FF9500 (Orange)
- **Error**: #FF3B30 (Red)
- **Typography**: System fonts for native feel
- **Spacing**: 8pt grid system
- **Border Radius**: 12px for cards and buttons

## 🔒 Security Features

- Secure authentication with Appwrite
- Password hashing on server
- JWT token management
- Input validation
- Secure document storage

## 📋 User Flows

### Registration Flow
1. Open app → Welcome screen
2. Tap "Get Started"
3. Fill registration form (name, email, phone, password)
4. Account created → Auto login → Home screen

### Booking Flow
1. Browse cars on Home screen
2. Tap on a car → View details
3. Tap "Book Now"
4. Select dates (start/end)
5. Enter pickup/dropoff locations
6. Review summary
7. Confirm booking → Success!

### Document Upload Flow
1. Profile → "My Documents"
2. Select document type
3. Choose camera or gallery
4. Upload → Pending verification

## 🎯 Future Enhancements

The following features can be added:
- [ ] Razorpay payment integration
- [ ] Push notifications
- [ ] In-app chat/messaging
- [ ] QR code for pickup/return
- [ ] GPS location tracking
- [ ] Rating and reviews
- [ ] Admin dashboard (web)
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Social login (Google, Apple)

## 🛠 Development Notes

### Key Dependencies
- `appwrite`: ^21.2.1
- `expo-router`: File-based routing
- `date-fns`: Date manipulation
- `@react-native-community/datetimepicker`: Date picker
- `expo-image-picker`: Image uploads
- `zustand`: State management (installed, ready to use)

### Testing
- Test on both iOS and Android
- Test different screen sizes
- Test with slow network
- Test edge cases (no cars, no bookings, etc.)

## 📞 Support

For issues or questions:
- Check Appwrite documentation
- Review Expo documentation
- Check the code comments for guidance

## 📄 License

This is a demo project for the Dream Today car rental platform.

---

**Built with ❤️ using Expo and Appwrite**
