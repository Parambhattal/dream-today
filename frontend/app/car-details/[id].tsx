import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { carService, Car } from '../../services/carService';

export default function CarDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCarDetails();
  }, [id]);

  const loadCarDetails = async () => {
    if (!id) return;

    try {
      const carData = await carService.getCarById(id);
      setCar(carData);
    } catch (error) {
      console.error('Error loading car details:', error);
      Alert.alert('Error', 'Failed to load car details');
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (!car) return;
    router.push({
      pathname: '/book-car',
      params: { carId: car.$id },
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </SafeAreaView>
    );
  }

  if (!car) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color="#999" />
          <Text style={styles.errorText}>Car not found</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.imageContainer}>
          {car.image ? (
            <Image source={{ uri: car.image }} style={styles.carImage} resizeMode="cover" />
          ) : (
            <View style={styles.placeholderImage}>
              <Ionicons name="car-sport" size={80} color="#999" />
            </View>
          )}
          <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
          <View style={[styles.statusBadge, { backgroundColor: car.status === 'available' ? '#34C759' : '#FF9500' }]}>
            <Text style={styles.statusText}>{car.status}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>{car.brand}</Text>
              <Text style={styles.model}>{car.model}</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>Per Day</Text>
              <Text style={styles.price}>₹{car.rentPerDay}</Text>
            </View>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.sectionTitle}>Car Details</Text>
            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Ionicons name="calendar-outline" size={20} color="#007AFF" />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>Year</Text>
                  <Text style={styles.detailValue}>{car.year}</Text>
                </View>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="key-outline" size={20} color="#007AFF" />
                <View style={styles.detailContent}>
                  <Text style={styles.detailLabel}>Car Number</Text>
                  <Text style={styles.detailValue}>{car.carNumber}</Text>
                </View>
              </View>
              {car.barcode && (
                <View style={styles.detailItem}>
                  <Ionicons name="barcode-outline" size={20} color="#007AFF" />
                  <View style={styles.detailContent}>
                    <Text style={styles.detailLabel}>Barcode</Text>
                    <Text style={styles.detailValue}>{car.barcode}</Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          <View style={styles.featuresCard}>
            <Text style={styles.sectionTitle}>Features & Amenities</Text>
            <View style={styles.featuresList}>
              <View style={styles.featureItem}>
                <Ionicons name="shield-checkmark" size={20} color="#34C759" />
                <Text style={styles.featureText}>Full Insurance Coverage</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="speedometer" size={20} color="#34C759" />
                <Text style={styles.featureText}>Unlimited Mileage</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="construct" size={20} color="#34C759" />
                <Text style={styles.featureText}>24/7 Roadside Assistance</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={20} color="#34C759" />
                <Text style={styles.featureText}>Regular Maintenance</Text>
              </View>
            </View>
          </View>

          <View style={styles.termsCard}>
            <Text style={styles.sectionTitle}>Rental Terms</Text>
            <Text style={styles.termsText}>• Valid driver's license required</Text>
            <Text style={styles.termsText}>• Minimum age: 21 years</Text>
            <Text style={styles.termsText}>• Security deposit required</Text>
            <Text style={styles.termsText}>• Fuel policy: Return with same fuel level</Text>
            <Text style={styles.termsText}>• Cancellation: Free up to 24 hours before pickup</Text>
          </View>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <View style={styles.footerContent}>
          <View>
            <Text style={styles.footerLabel}>Total per day</Text>
            <Text style={styles.footerPrice}>₹{car.rentPerDay}</Text>
          </View>
          <TouchableOpacity
            style={[styles.bookButton, car.status !== 'available' && styles.bookButtonDisabled]}
            onPress={handleBookNow}
            disabled={car.status !== 'available'}
          >
            <Text style={styles.bookButtonText}>
              {car.status === 'available' ? 'Book Now' : 'Not Available'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    height: 300,
    backgroundColor: '#f0f0f0',
    position: 'relative',
  },
  carImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  closeButton: {
    position: 'absolute',
    top: 48,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadge: {
    position: 'absolute',
    top: 48,
    right: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  brand: {
    fontSize: 14,
    color: '#666',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  model: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  detailsGrid: {
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailContent: {
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  featuresCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
  termsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 100,
  },
  termsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 24,
  },
  footer: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  footerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  footerLabel: {
    fontSize: 12,
    color: '#666',
  },
  footerPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  bookButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  bookButtonDisabled: {
    backgroundColor: '#ccc',
  },
  bookButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
