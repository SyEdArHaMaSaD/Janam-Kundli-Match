import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import api from '../services/api';
import { COLORS } from '../constants/config';

export default function KundliScreen() {
  const [kundli, setKundli] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchKundli();
  }, []);

  const fetchKundli = async () => {
    try {
      const response = await api.getKundli();
      if (response.success) {
        setKundli(response.kundli);
      }
    } catch (error) {
      console.error('Error fetching kundli:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderPlanetaryPositions = (positions) => {
    if (!positions) return null;

    return Object.entries(positions).map(([planet, data]) => (
      <View key={planet} style={styles.planetRow}>
        <Text style={styles.planetName}>{planet}</Text>
        <View style={styles.planetInfo}>
          <Text style={styles.planetSign}>{data.sign}</Text>
          <Text style={styles.planetHouse}>House {data.house}</Text>
        </View>
      </View>
    ));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading your Kundli...</Text>
      </View>
    );
  }

  if (!kundli) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔮</Text>
        <Text style={styles.emptyText}>No Kundli found</Text>
        <Text style={styles.emptySubtext}>Please generate your Kundli first</Text>
      </View>
    );
  }

  const { kundliData } = kundli;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🔮</Text>
        <Text style={styles.headerTitle}>Your Birth Chart</Text>
        <Text style={styles.headerDate}>
          Generated on {new Date(kundli.generatedAt).toLocaleDateString()}
        </Text>
      </View>

      {kundliData?.summary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Overview</Text>
          <Text style={styles.summaryText}>{kundliData.summary}</Text>
        </View>
      )}

      {kundliData?.planetaryPositions && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🪐 Planetary Positions</Text>
          {renderPlanetaryPositions(kundliData.planetaryPositions)}
        </View>
      )}

      {kundliData?.dashas && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⏰ Current Dasha Period</Text>
          <View style={styles.dashaCard}>
            <View style={styles.dashaRow}>
              <Text style={styles.dashaLabel}>Mahadasha</Text>
              <Text style={styles.dashaValue}>{kundliData.dashas.mahadasha}</Text>
            </View>
            <View style={styles.dashaRow}>
              <Text style={styles.dashaLabel}>Antardasha</Text>
              <Text style={styles.dashaValue}>{kundliData.dashas.antardasha}</Text>
            </View>
            {kundliData.dashas.remaining && (
              <View style={styles.dashaRow}>
                <Text style={styles.dashaLabel}>Remaining</Text>
                <Text style={styles.dashaValue}>{kundliData.dashas.remaining}</Text>
              </View>
            )}
          </View>
        </View>
      )}

      {kundliData?.yogas && kundliData.yogas.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✨ Special Yogas</Text>
          {kundliData.yogas.map((yoga, index) => (
            <View key={index} style={styles.yogaCard}>
              <Text style={styles.yogaIcon}>⭐</Text>
              <Text style={styles.yogaText}>{yoga}</Text>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity style={styles.refreshButton} onPress={fetchKundli}>
        <Text style={styles.refreshButtonText}>🔄 Refresh Kundli</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: COLORS.gray,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 20,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.gray,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 5,
  },
  headerDate: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
  },
  section: {
    backgroundColor: COLORS.white,
    margin: 15,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 15,
  },
  summaryText: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 22,
  },
  planetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  planetName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.black,
  },
  planetInfo: {
    alignItems: 'flex-end',
  },
  planetSign: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  planetHouse: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  dashaCard: {
    backgroundColor: COLORS.background,
    padding: 15,
    borderRadius: 10,
  },
  dashaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  dashaLabel: {
    fontSize: 14,
    color: COLORS.gray,
  },
  dashaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.black,
  },
  yogaCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  yogaIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  yogaText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.gray,
  },
  refreshButton: {
    backgroundColor: COLORS.secondary,
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  refreshButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

