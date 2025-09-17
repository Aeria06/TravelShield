import React, { useState } from 'react';
import { colors } from '../../components/colors';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import MapView, { Marker, Polyline } from '../../components/MapView';
import { Route, MapPin, Navigation, TriangleAlert as AlertTriangle } from 'lucide-react-native';

interface JourneyState {
  isActive: boolean;
  startLocation: string;
  destination: string;
  route: any[];
}

export default function JourneyScreen() {
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [journey, setJourney] = useState<JourneyState>({
    isActive: false,
    startLocation: '',
    destination: '',
    route: [],
  });

  // Mock route coordinates
  const mockRoute = [
    { latitude: 37.7749, longitude: -122.4194 },
    { latitude: 37.7849, longitude: -122.4294 },
    { latitude: 37.7949, longitude: -122.4394 },
    { latitude: 37.8049, longitude: -122.4494 },
  ];

  const handleStartJourney = () => {
    if (!startLocation.trim() || !destination.trim()) {
      Alert.alert('Error', 'Please fill in both start location and destination');
      return;
    }

    setJourney({
      isActive: true,
      startLocation: startLocation.trim(),
      destination: destination.trim(),
      route: mockRoute,
    });

    Alert.alert(
      'Journey Started!',
      `Route planned from ${startLocation} to ${destination}. Stay safe and follow the designated path.`,
      [{ text: 'Got it', style: 'default' }]
    );
  };

  const handleStopJourney = () => {
    Alert.alert(
      'Stop Journey',
      'Are you sure you want to end your current journey?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Stop',
          style: 'destructive',
          onPress: () => {
            setJourney({
              isActive: false,
              startLocation: '',
              destination: '',
              route: [],
            });
            setStartLocation('');
            setDestination('');
          },
        },
      ]
    );
  };

  const simulateDeviation = () => {
    Alert.alert(
      '⚠️ Route Deviation Alert',
      'Route changed! You have deviated from the planned path. Please return to the safe route or update your destination.',
      [
        { text: 'Return to Route', style: 'default' },
        { text: 'Update Route', style: 'cancel' },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Route color="#2563EB" size={24} />
          <Text style={styles.headerTitle}>Journey Planner</Text>
        </View>
        {journey.isActive && (
          <View style={styles.activeIndicator}>
            <Text style={styles.activeText}>ACTIVE</Text>
          </View>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Journey Form */}
        {!journey.isActive ? (
          <View style={styles.planningSection}>
            <Text style={styles.sectionTitle}>Plan Your Journey</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Start Location</Text>
              <View style={styles.inputContainer}>
                <MapPin color="#6B7280" size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={startLocation}
                  onChangeText={setStartLocation}
                  placeholder="Enter starting point"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Destination</Text>
              <View style={styles.inputContainer}>
                <Navigation color="#6B7280" size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.textInput}
                  value={destination}
                  onChangeText={setDestination}
                  placeholder="Enter destination"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            <TouchableOpacity style={styles.startButton} onPress={handleStartJourney}>
              <Route color="#FFFFFF" size={20} />
              <Text style={styles.startButtonText}>Start Journey</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Active Journey */
          <View style={styles.activeSection}>
            <Text style={styles.sectionTitle}>Active Journey</Text>
            
            <View style={styles.journeyInfo}>
              <View style={styles.journeyItem}>
                <MapPin color="#10B981" size={20} />
                <View style={styles.journeyText}>
                  <Text style={styles.journeyLabel}>From</Text>
                  <Text style={styles.journeyValue}>{journey.startLocation}</Text>
                </View>
              </View>
              
              <View style={styles.journeyItem}>
                <Navigation color="#EF4444" size={20} />
                <View style={styles.journeyText}>
                  <Text style={styles.journeyLabel}>To</Text>
                  <Text style={styles.journeyValue}>{journey.destination}</Text>
                </View>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.deviationButton} onPress={simulateDeviation}>
                <AlertTriangle color="#FFFFFF" size={20} />
                <Text style={styles.deviationButtonText}>Simulate Deviation</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.stopButton} onPress={handleStopJourney}>
                <Text style={styles.stopButtonText}>End Journey</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Map Section */}
        <View style={styles.mapSection}>
          <Text style={styles.sectionTitle}>
            {journey.isActive ? 'Your Route' : 'Preview Map'}
          </Text>
          
          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: 37.7749,
                longitude: -122.4194,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }}
            >
              {journey.isActive && journey.route.length > 0 && (
                <>
                  <Polyline
                    coordinates={journey.route}
                    strokeColor="#2563EB"
                    strokeWidth={4}
                    lineDashPattern={[10, 5]}
                  />
                  <Marker
                    coordinate={journey.route[0]}
                    title="Start"
                    description={journey.startLocation}
                    pinColor="#10B981"
                  />
                  <Marker
                    coordinate={journey.route[journey.route.length - 1]}
                    title="Destination"
                    description={journey.destination}
                    pinColor="#EF4444"
                  />
                </>
              )}
              
              {!journey.isActive && (
                <Marker
                  coordinate={{ latitude: 37.7749, longitude: -122.4194 }}
                  title="San Francisco"
                  description="Plan your journey to see the route"
                />
              )}
            </MapView>
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tip}>• Share your journey details with trusted contacts</Text>
            <Text style={styles.tip}>• Stick to well-lit and populated areas</Text>
            <Text style={styles.tip}>• Keep your phone charged and emergency contacts ready</Text>
            <Text style={styles.tip}>• Trust your instincts - if something feels wrong, find help</Text>
          </View>
        </View>
      </ScrollView>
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
  activeIndicator: {
    backgroundColor: colors.accent2,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeText: {
    color: colors.light,
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  planningSection: {
    backgroundColor: colors.accent1,
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  activeSection: {
    backgroundColor: colors.accent1,
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent2,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.accent2,
    borderRadius: 8,
    backgroundColor: colors.light,
  },
  inputIcon: {
    marginLeft: 12,
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: colors.dark,
  },
  startButton: {
    backgroundColor: colors.dark,
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  startButtonText: {
    color: colors.light,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  journeyInfo: {
    marginBottom: 20,
  },
  journeyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  journeyText: {
    marginLeft: 12,
  },
  journeyLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  journeyValue: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  deviationButton: {
    flex: 1,
    backgroundColor: colors.accent2,
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviationButtonText: {
    color: colors.light,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  stopButton: {
    flex: 1,
    backgroundColor: colors.dark,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopButtonText: {
    color: colors.light,
    fontSize: 14,
    fontWeight: '600',
  },
  mapSection: {
    backgroundColor: colors.accent1,
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  mapContainer: {
    height: 250,
    borderRadius: 8,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  tipsSection: {
    backgroundColor: colors.accent1,
    margin: 16,
    marginTop: 0,
    marginBottom: 32,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tipsList: {
    marginTop: 4,
  },
  tip: {
    fontSize: 14,
    color: colors.accent2,
    lineHeight: 20,
    marginBottom: 8,
  },
});