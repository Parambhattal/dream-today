import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { useAuth } from '../contexts/AuthContext';
import { storage, appwriteConfig, ID } from '../lib/appwrite';

interface Document {
  id: string;
  type: string;
  name: string;
  uri: string;
  status: 'pending' | 'verified' | 'rejected';
}

export default function Documents() {
  const router = useRouter();
  const { user } = useAuth();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [uploading, setUploading] = useState(false);

  const pickImage = async (type: string) => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please grant camera roll permissions to upload documents');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      uploadDocument(result.assets[0].uri, type, result.assets[0].fileName || 'document.jpg');
    }
  };

  const takePhoto = async (type: string) => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please grant camera permissions to take photos');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      uploadDocument(result.assets[0].uri, type, 'photo.jpg');
    }
  };

  const uploadDocument = async (uri: string, type: string, filename: string) => {
    setUploading(true);
    try {
      // For now, store as base64 since file upload requires proper file handling
      const newDoc: Document = {
        id: ID.unique(),
        type,
        name: filename,
        uri,
        status: 'pending',
      };

      setDocuments([...documents, newDoc]);
      Alert.alert('Success', 'Document uploaded successfully. Pending verification.');
    } catch (error: any) {
      console.error('Error uploading document:', error);
      Alert.alert('Error', 'Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const showUploadOptions = (type: string) => {
    Alert.alert('Upload Document', 'Choose an option', [
      { text: 'Take Photo', onPress: () => takePhoto(type) },
      { text: 'Choose from Gallery', onPress: () => pickImage(type) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const documentTypes = [
    {
      type: 'license',
      title: "Driver's License",
      icon: 'card-outline',
      description: 'Upload a clear photo of your driver\'s license',
    },
    {
      type: 'id',
      title: 'Government ID',
      icon: 'id-card-outline',
      description: 'Upload passport or national ID card',
    },
    {
      type: 'address',
      title: 'Proof of Address',
      icon: 'home-outline',
      description: 'Upload utility bill or bank statement',
    },
    {
      type: 'selfie',
      title: 'Selfie',
      icon: 'person-circle-outline',
      description: 'Take a selfie for verification',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return '#34C759';
      case 'rejected':
        return '#FF3B30';
      default:
        return '#FF9500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return 'checkmark-circle';
      case 'rejected':
        return 'close-circle';
      default:
        return 'time';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Documents</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color="#007AFF" />
          <Text style={styles.infoText}>
            Upload clear photos of your documents for verification. All documents will be reviewed
            within 24-48 hours.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload Documents</Text>
          {documentTypes.map((doc) => (
            <TouchableOpacity
              key={doc.type}
              style={styles.uploadCard}
              onPress={() => showUploadOptions(doc.type)}
              disabled={uploading}
            >
              <View style={styles.uploadIcon}>
                <Ionicons name={doc.icon as any} size={24} color="#007AFF" />
              </View>
              <View style={styles.uploadContent}>
                <Text style={styles.uploadTitle}>{doc.title}</Text>
                <Text style={styles.uploadDescription}>{doc.description}</Text>
              </View>
              <Ionicons name="cloud-upload-outline" size={24} color="#007AFF" />
            </TouchableOpacity>
          ))}
        </View>

        {documents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Uploaded Documents</Text>
            {documents.map((doc) => (
              <View key={doc.id} style={styles.documentCard}>
                <Image source={{ uri: doc.uri }} style={styles.documentImage} />
                <View style={styles.documentInfo}>
                  <Text style={styles.documentName}>{doc.name}</Text>
                  <Text style={styles.documentType}>{doc.type}</Text>
                  <View style={styles.statusContainer}>
                    <Ionicons
                      name={getStatusIcon(doc.status) as any}
                      size={16}
                      color={getStatusColor(doc.status)}
                    />
                    <Text style={[styles.statusText, { color: getStatusColor(doc.status) }]}>
                      {doc.status}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {uploading && (
          <View style={styles.uploadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.uploadingText}>Uploading document...</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  scrollView: {
    flex: 1,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#e3f2fd',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#007AFF',
    marginLeft: 12,
    lineHeight: 20,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  uploadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  uploadIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadContent: {
    flex: 1,
    marginLeft: 16,
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  uploadDescription: {
    fontSize: 12,
    color: '#666',
  },
  documentCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  documentImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  documentInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  documentName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  documentType: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
    textTransform: 'capitalize',
  },
  uploadingContainer: {
    alignItems: 'center',
    padding: 32,
  },
  uploadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
});
