import React, { useState, useEffect } from 'react';
import { colors } from '../../components/colors';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import MapView, { Circle, Marker } from '../../components/MapView';
import { TriangleAlert as AlertTriangle, Shield } from 'lucide-react-native';

type Zone = 'safe' | 'caution' | 'danger';

export default function DashboardScreen() {
  const [currentZone, setCurrentZone] = useState<Zone>('safe');
  const [userLocation, setUserLocation] = useState({
    latitude: 37.7749,
    longitude: -122.4194,
  });

  // Mock location coordinates for different zones
  const locations = {
    safe: { latitude: 37.7749, longitude: -122.4194 },
    caution: { latitude: 37.7849, longitude: -122.4294 },
    danger: { latitude: 37.7949, longitude: -122.4394 },
  };

  const zoneColors = {
    safe: '#10B981',
    caution: '#F59E0B',
    danger: '#EF4444',
  };

  const handleEmergency = () => {
    Alert.alert(
      '🚨 Emergency Alert',
      `Emergency triggered! Location sent.\nCurrent Zone: ${currentZone.toUpperCase()}\nCoordinates: ${userLocation.latitude.toFixed(4)}, ${userLocation.longitude.toFixed(4)}`,
      [{ text: 'OK', style: 'default' }]
    );
  };

  const simulateZoneChange = () => {
    const zones: Zone[] = ['safe', 'caution', 'danger'];
    const currentIndex = zones.indexOf(currentZone);
    const nextIndex = (currentIndex + 1) % zones.length;
    const nextZone = zones[nextIndex];
    
    setCurrentZone(nextZone);
    setUserLocation(locations[nextZone]);
    
    Alert.alert(
      'Zone Change Alert',
      `You've moved to a ${nextZone.toUpperCase()} zone. Please be aware of your surroundings.`,
      [{ text: 'Understood', style: 'default' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Shield color="#2563EB" size={24} />
          <Text style={styles.headerTitle}>TravelShield Dashboard</Text>
        </View>
        <View style={[styles.zoneIndicator, { backgroundColor: zoneColors[currentZone] }]}>
          <Text style={styles.zoneText}>{currentZone.toUpperCase()}</Text>
        </View>
      </View>

      {/* Map Container */}
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: 37.7749,
            longitude: -122.4194,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          region={{
            latitude: userLocation.latitude,
            longitude: userLocation.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          {/* Safety Zones */}
          <Circle
            center={{ latitude: 37.7749, longitude: -122.4194 }}
            radius={800}
            fillColor="rgba(16, 185, 129, 0.2)"
            strokeColor="#10B981"
            strokeWidth={2}
          />
          <Circle
            center={{ latitude: 37.7849, longitude: -122.4294 }}
            radius={600}
            fillColor="rgba(245, 158, 11, 0.2)"
            strokeColor="#F59E0B"
            strokeWidth={2}
          />
          <Circle
            center={{ latitude: 37.7949, longitude: -122.4394 }}
            radius={400}
            fillColor="rgba(239, 68, 68, 0.2)"
            strokeColor="#EF4444"
            strokeWidth={2}
          />
          
          {/* User Location Marker */}
          <Marker
            coordinate={userLocation}
            title="Your Location"
            description={`Currently in ${currentZone} zone`}
          />
        </MapView>

        {/* Emergency Button */}
        <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergency}>
          <AlertTriangle color="#FFFFFF" size={24} />
          <Text style={styles.emergencyText}>SOS</Text>
        </TouchableOpacity>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.simulateButton} onPress={simulateZoneChange}>
          <Text style={styles.simulateButtonText}>Simulate Zone Change</Text>
        </TouchableOpacity>
        
        <View style={styles.legend}>
          <Text style={styles.legendTitle}>Safety Zones:</Text>
          <View style={styles.legendItems}>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: '#10B981' }]} />
              <Text style={styles.legendLabel}>Safe</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: '#F59E0B' }]} />
              <Text style={styles.legendLabel}>Caution</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendColor, { backgroundColor: '#EF4444' }]} />
              <Text style={styles.legendLabel}>Danger</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.accent1,
    borderBottomWidth: 1,
    borderBottomColor: colors.accent2,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginLeft: 8,
  },
  zoneIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.accent2,
  },
  zoneText: {
    color: colors.light,
    fontSize: 12,
    fontWeight: 'bold',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  emergencyButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: colors.dark,
    borderRadius: 50,
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.accent2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  emergencyText: {
    color: colors.light,
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
  },
  controls: {
    backgroundColor: colors.accent1,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.accent2,
  },
  simulateButton: {
    backgroundColor: colors.accent2,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  simulateButtonText: {
    color: colors.light,
    fontSize: 14,
    fontWeight: '600',
  },
  legend: {
    marginTop: 8,
  },
  legendTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 8,
  },
  legendItems: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 12,
    color: colors.accent2,
  },
});