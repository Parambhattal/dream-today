import { databases, appwriteConfig, ID, Query } from '../lib/appwrite';

export interface Rental {
  $id: string;
  rentalId: string;
  carId: string;
  userId: string;
  startDate: string;
  endDate: string;
  totalCost: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  $createdAt: string;
  $updatedAt: string;
}

export const rentalService = {
  async createRental(rentalData: {
    carId: string;
    userId: string;
    startDate: string;
    endDate: string;
    totalCost: number;
  }): Promise<Rental> {
    try {
      const response = await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId,
        ID.unique(),
        {
          rentalId: ID.unique(),
          ...rentalData,
          status: 'pending',
        }
      );
      return response as any;
    } catch (error) {
      console.error('Error creating rental:', error);
      throw error;
    }
  },

  async getUserRentals(userId: string): Promise<Rental[]> {
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId,
        [
          Query.equal('userId', userId)
        ]
      );
      return response.documents as any[];
    } catch (error) {
      console.error('Error fetching user rentals:', error);
      throw error;
    }
  },

  async getAllRentals(): Promise<Rental[]> {
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId
      );
      return response.documents as any[];
    } catch (error) {
      console.error('Error fetching all rentals:', error);
      throw error;
    }
  },

  async getRentalById(rentalId: string): Promise<Rental | null> {
    try {
      const response = await databases.getDocument(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId,
        rentalId
      );
      return response as any;
    } catch (error) {
      console.error('Error fetching rental:', error);
      return null;
    }
  },

  async updateRentalStatus(documentId: string, status: Rental['status']): Promise<Rental> {
    try {
      const response = await databases.updateDocument(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId,
        documentId,
        { status }
      );
      return response as any;
    } catch (error) {
      console.error('Error updating rental status:', error);
      throw error;
    }
  },

  async extendRental(documentId: string, newEndDate: string, additionalCost: number): Promise<Rental> {
    try {
      const rental = await databases.getDocument(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId,
        documentId
      );

      const response = await databases.updateDocument(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId,
        documentId,
        {
          endDate: newEndDate,
          totalCost: (rental as any).totalCost + additionalCost,
        }
      );
      return response as any;
    } catch (error) {
      console.error('Error extending rental:', error);
      throw error;
    }
  },

  async cancelRental(documentId: string): Promise<Rental> {
    try {
      const response = await databases.updateDocument(
        appwriteConfig.databaseId,
        appwriteConfig.rentalsCollectionId,
        documentId,
        { status: 'cancelled' }
      );
      return response as any;
    } catch (error) {
      console.error('Error cancelling rental:', error);
      throw error;
    }
  },
};
