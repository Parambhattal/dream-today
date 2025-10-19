import { databases, storage, appwriteConfig, ID, Query } from '../lib/appwrite';

export interface Car {
  $id: string;
  carId: string;
  carNumber: string;
  model: string;
  brand: string;
  year: number;
  barcode?: string;
  status: 'available' | 'rented' | 'maintenance';
  rentPerDay: number;
  image?: string;
  $createdAt: string;
  $updatedAt: string;
}

export const carService = {
  async getAllCars(): Promise<Car[]> {
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.carsCollectionId
      );
      return response.documents as any[];
    } catch (error) {
      console.error('Error fetching cars:', error);
      throw error;
    }
  },

  async getAvailableCars(): Promise<Car[]> {
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.carsCollectionId,
        [
          Query.equal('status', 'available')
        ]
      );
      return response.documents as any[];
    } catch (error) {
      console.error('Error fetching available cars:', error);
      throw error;
    }
  },

  async getCarById(carId: string): Promise<Car | null> {
    try {
      const response = await databases.getDocument(
        appwriteConfig.databaseId,
        appwriteConfig.carsCollectionId,
        carId
      );
      return response as any;
    } catch (error) {
      console.error('Error fetching car:', error);
      return null;
    }
  },

  async searchCars(searchTerm: string): Promise<Car[]> {
    try {
      const response = await databases.listDocuments(
        appwriteConfig.databaseId,
        appwriteConfig.carsCollectionId
      );
      
      // Client-side filtering since Appwrite search is limited
      const filtered = response.documents.filter((car: any) => {
        const search = searchTerm.toLowerCase();
        return (
          car.brand?.toLowerCase().includes(search) ||
          car.model?.toLowerCase().includes(search) ||
          car.carNumber?.toLowerCase().includes(search)
        );
      });
      
      return filtered as any[];
    } catch (error) {
      console.error('Error searching cars:', error);
      throw error;
    }
  },

  async createCar(carData: Partial<Car>): Promise<Car> {
    try {
      const response = await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.carsCollectionId,
        ID.unique(),
        {
          carId: ID.unique(),
          ...carData,
          status: carData.status || 'available',
        }
      );
      return response as any;
    } catch (error) {
      console.error('Error creating car:', error);
      throw error;
    }
  },

  async updateCar(documentId: string, carData: Partial<Car>): Promise<Car> {
    try {
      const response = await databases.updateDocument(
        appwriteConfig.databaseId,
        appwriteConfig.carsCollectionId,
        documentId,
        carData
      );
      return response as any;
    } catch (error) {
      console.error('Error updating car:', error);
      throw error;
    }
  },

  async deleteCar(documentId: string): Promise<void> {
    try {
      await databases.deleteDocument(
        appwriteConfig.databaseId,
        appwriteConfig.carsCollectionId,
        documentId
      );
    } catch (error) {
      console.error('Error deleting car:', error);
      throw error;
    }
  },
};
