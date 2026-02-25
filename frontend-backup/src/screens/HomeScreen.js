import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { COLORS } from '../constants/config';

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [hasKundli, setHasKundli] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkKundli();
  }, []);

  const checkKundli = async () => {
    try {
      const response = await api.getKundli();
      if (response.success) {
        setHasKundli(true);
      }
    } catch (error) {
      setHasKundli(false);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateKundli = async () => {
    if (!hasKundli) {
      Alert.alert(
        'Generate Kundli',
        'Would you like to generate your birth chart now?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Generate',
            onPress: async () => {
              setLoading(true);
              try {
                const response = await api.generateKundli();
                if (response.success) {
                  setHasKundli(true);
                  Alert.alert('Success', 'Your Kundli has been generated!');
                  navigation.navigate('Kundli');
                }
              } catch (error) {
                Alert.alert('Error', 'Failed to generate Kundli. Please try again.');
              } finally {
                setLoading(false);
              }
            },
          },
        ]
      );
    } else {
      navigation.navigate('Kundli');
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: logout, style: 'destructive' },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.greeting}>Namaste, {user?.name || 'User'} 🙏</Text>
        <Text style={styles.subtitle}>Welcome to your astrology journey</Text>
      </LinearGradient>

      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={styles.loader} />
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.cardIcon}>🔮</Text>
              <Text style={styles.cardTitle}>Your Birth Chart</Text>
              <Text style={styles.cardText}>
                {hasKundli
                  ? 'Your Kundli is ready for consultation'
                  : 'Generate your personalized Kundli'}
              </Text>
              <TouchableOpacity style={styles.cardButton} onPress={handleGenerateKundli}>
                <Text style={styles.cardButtonText}>
                  {hasKundli ? 'View Kundli' : 'Generate Kundli'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardIcon}>💬</Text>
              <Text style={styles.cardTitle}>AI Consultation</Text>
              <Text style={styles.cardText}>
                Ask questions and get personalized predictions
              </Text>
              <TouchableOpacity
                style={[styles.cardButton, !hasKundli && styles.disabledButton]}
                onPress={() => navigation.navigate('Chat')}
                disabled={!hasKundli}
              >
                <Text style={styles.cardButtonText}>
                  {hasKundli ? 'Start Chat' : 'Generate Kundli First'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardIcon}>👤</Text>
              <Text style={styles.cardTitle}>My Profile</Text>
              <Text style={styles.cardText}>View and update your personal information</Text>
              <TouchableOpacity
                style={styles.cardButton}
                onPress={() => navigation.navigate('Profile')}
              >
                <Text style={styles.cardButtonText}>View Profile</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.features}>
              <Text style={styles.featuresTitle}>✨ Features</Text>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🌟</Text>
                <Text style={styles.featureText}>Personalized birth chart analysis</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🤖</Text>
                <Text style={styles.featureText}>AI-powered predictions</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🎤</Text>
                <Text style={styles.featureText}>Voice responses</Text>
              </View>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>📊</Text>
                <Text style={styles.featureText}>Detailed planetary positions</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 30,
    paddingTop: 20,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.white,
    opacity: 0.9,
  },
  content: {
    padding: 20,
    marginTop: -20,
  },
  loader: {
    marginTop: 50,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 15,
  },
  cardButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: COLORS.gray,
  },
  cardButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  features: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  featureText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  logoutButton: {
    backgroundColor: COLORS.error,
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  logoutText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

