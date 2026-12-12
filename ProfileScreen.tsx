
import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Mail, ShieldCheck } from 'lucide-react-native';
import { signOut } from '@react-native-firebase/auth';

import { firebaseAuth } from '../../firebase/firebase';
import { COLORS, PAGE_GUTTER } from '../../theme';

export default function ProfileScreen() {
  const [errorMessage, setErrorMessage] = useState('');
  const [isSigningOut, setIsSigningOut] = useState(false);
  const email = firebaseAuth.currentUser?.email ?? 'Signed-in account';

  const handleSignOut = async () => {
    setIsSigningOut(true);
    setErrorMessage('');
    try {
      await signOut(firebaseAuth);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to sign out.',
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <View style={styles.avatar}>
          <ShieldCheck color={COLORS.success} size={30} />
        </View>
        <Text style={styles.title}>My Profile</Text>
        <Text style={styles.label}>Your account</Text>
        <View style={styles.emailRow}>
          <Mail color={COLORS.textSecondary} size={18} />
          <Text style={styles.email}>{email}</Text>
        </View>

        {errorMessage !== '' && (
          <Text style={styles.error}>{errorMessage}</Text>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={handleSignOut}
          disabled={isSigningOut}
          activeOpacity={0.85}
        >
          {isSigningOut ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Sign out</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 520,
    padding: PAGE_GUTTER,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 22,
    alignItems: 'flex-start',
  },
  avatar: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceLight,
    marginBottom: 18,
  },
  title: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: '800',
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 18,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    width: '100%',
  },
  email: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    marginLeft: 9,
    flexWrap: 'wrap',
  },
  error: {
    color: COLORS.danger,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 16,
  },
  button: {
    width: '100%',
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    marginTop: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
