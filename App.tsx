
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { onAuthStateChanged, type User } from '@react-native-firebase/auth';
import { ShieldCheck } from 'lucide-react-native';

import AppNavigator from './src/navigation/AppNavigator';
import AuthScreen from './src/features/auth/AuthScreen';
import SplashScreen from './src/features/auth/SplashScreen';
import { firebaseAuth } from './src/firebase/firebase';
import { COLORS } from './src/theme';

const MIN_SPLASH_DURATION_MS = 1500;

const TrustCheckTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: COLORS.background,
    card: COLORS.surface,
    primary: COLORS.primary,
    text: COLORS.text,
    border: COLORS.border,
  },
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [hasSplashDurationElapsed, setHasSplashDurationElapsed] =
    useState(false);
  const [firebaseError, setFirebaseError] = useState('');

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    const splashTimer = setTimeout(
      () => setHasSplashDurationElapsed(true),
      MIN_SPLASH_DURATION_MS,
    );

    try {
      if (typeof firebaseAuth?.onAuthStateChanged !== 'function') {
        throw new Error('Firebase Auth did not initialize correctly.');
      }

      unsubscribe = onAuthStateChanged(firebaseAuth, nextUser => {
        setUser(nextUser);
        setIsInitializing(false);
        setFirebaseError('');
      });
    } catch (error) {
      setFirebaseError(
        error instanceof Error
          ? error.message
          : 'Unable to initialize Firebase Authentication.',
      );
      setIsInitializing(false);
    }

    return () => {
      clearTimeout(splashTimer);
      unsubscribe?.();
    };
  }, []);

  if (isInitializing || !hasSplashDurationElapsed) {
    return (
      <SafeAreaProvider>
        <SplashScreen />
      </SafeAreaProvider>
    );
  }

  if (firebaseError !== '') {
    return (
      <SafeAreaProvider>
        <View style={styles.loading}>
          <View style={styles.errorIcon}>
            <ShieldCheck color={COLORS.danger} size={42} />
          </View>
          <Text style={styles.errorTitle}>Firebase connection failed</Text>
          <Text style={styles.errorMessage}>{firebaseError}</Text>
          <Text style={styles.loadingText}>
            Rebuild and reinstall the Android app after connecting your device.
          </Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={TrustCheckTheme}>
        {user ? <AppNavigator /> : <AuthScreen />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    padding: 20,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
  errorIcon: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },
  errorTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
  },
  errorMessage: {
    color: COLORS.danger,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 12,
    textAlign: 'center',
  },
});
