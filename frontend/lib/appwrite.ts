import { Client, Account, Databases, Storage, Query, ID } from 'appwrite';
import Constants from 'expo-constants';

// Initialize Appwrite Client
const client = new Client();

client
  .setEndpoint(Constants.expoConfig?.extra?.appwriteEndpoint || process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || '')
  .setProject(Constants.expoConfig?.extra?.appwriteProjectId || process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || '');

// Initialize Services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// Configuration
export const appwriteConfig = {
  endpoint: Constants.expoConfig?.extra?.appwriteEndpoint || process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1',
  projectId: Constants.expoConfig?.extra?.appwriteProjectId || process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || '68dff295002946a11a84',
  databaseId: Constants.expoConfig?.extra?.appwriteDatabaseId || process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || '68e017ee0036b9a84591',
  storageBucketId: Constants.expoConfig?.extra?.appwriteStorageBucketId || process.env.EXPO_PUBLIC_APPWRITE_STORAGE_BUCKET_ID || '68f4bb7600091accf872',
  usersCollectionId: process.env.EXPO_PUBLIC_USERS_COLLECTION_ID || 'users_collection',
  carsCollectionId: process.env.EXPO_PUBLIC_CARS_COLLECTION_ID || 'cars_collection',
  rentalsCollectionId: process.env.EXPO_PUBLIC_RENTALS_COLLECTION_ID || 'rentals_collection',
  adminsCollectionId: process.env.EXPO_PUBLIC_ADMINS_COLLECTION_ID || 'admins_collection',
};

export { Query, ID };
export default client;
