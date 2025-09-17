import React, { useState } from 'react';
import { colors } from '../components/colors';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { Shield } from 'lucide-react-native';

export default function LoginScreen() {
  const [verifiedId, setVerifiedId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!verifiedId.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    // Mock authentication - always succeed
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Shield color="#2563eb" size={48} />
          <Text style={styles.title}>TravelShield</Text>
        </View>
        <Text style={styles.subtitle}>Your Safety Companion</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Verified ID</Text>
          <TextInput
            style={styles.input}
            value={verifiedId}
            onChangeText={setVerifiedId}
            placeholder="Enter your verified ID"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Sign In</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Demo credentials: Any ID and password</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.dark,
    marginLeft: 12,
  },
  subtitle: {
    fontSize: 16,
    color: colors.accent2,
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: colors.accent1,
    padding: 24,
    borderRadius: 16,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.accent2,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    backgroundColor: colors.light,
    color: colors.dark,
  },
  loginButton: {
    backgroundColor: colors.dark,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: colors.light,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    color: colors.accent2,
    fontSize: 14,
    fontStyle: 'italic',
  },
});