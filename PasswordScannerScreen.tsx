
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';

import {
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  ScanLine,
  AlertCircle,
  Trash2,
} from 'lucide-react-native';

import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';
import { recordScanHistory } from '../../firebase/scanHistory';
import { scanPassword } from './passwordScanner';
import type { PasswordScanResult } from './types';
import PasswordResultCard from './PasswordResultCard';

export default function PasswordScannerScreen() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState<PasswordScanResult | null>(null);
  const [message, setMessage] = useState('');

  const handleScan = async () => {
    if (!password.trim()) {
      setMessage('Please enter a password first.');
      setResult(null);
      return;
    }

    const scanResult = scanPassword(password);
    setResult(scanResult);
    setMessage('');

    try {
      await recordScanHistory({
        scanType: 'Password',
        score: scanResult.score,
        riskLevel:
          scanResult.strength === 'Strong'
            ? 'Low'
            : scanResult.strength === 'Medium'
              ? 'Medium'
              : 'High',
      });
    } catch (error) {
      setMessage(
        `Analysis completed, but history could not be saved: ${
          error instanceof Error ? error.message : 'Please try again.'
        }`,
      );
    }
  };

  const handleClear = () => {
    setPassword('');
    setResult(null);
    setMessage('');
    setShowPassword(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headingContainer}>
          <View style={styles.iconContainer}>
            <LockKeyhole size={30} color={COLORS.primary} />
          </View>

          <Text style={styles.title}>
            Password Checker
          </Text>

          <Text style={styles.subtitle}>
            Check your password strength and identify
            basic security weaknesses.
          </Text>
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.label}>
            Enter Your Password
          </Text>

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Enter password here..."
              placeholderTextColor={COLORS.textSecondary}
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                setResult(null);
                setMessage('');
              }}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              textContentType="none"
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              {showPassword ? (
                <EyeOff size={21} color={COLORS.textSecondary} />
              ) : (
                <Eye size={21} color={COLORS.textSecondary} />
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.scanButton}
            onPress={handleScan}
            activeOpacity={0.8}
          >
            <ScanLine size={20} color="#FFFFFF" />

            <Text style={styles.scanButtonText}>
              Analyze Password
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            activeOpacity={0.7}
          >
            <Trash2 size={16} color={COLORS.textSecondary} />

            <Text style={styles.clearText}>
              Clear Password
            </Text>
          </TouchableOpacity>

          {message !== '' && (
            <View style={styles.messageBox}>
              <AlertCircle size={18} color={COLORS.danger} />
              <Text style={styles.messageText}>
                {message}
              </Text>
            </View>
          )}
        </View>

        {result !== null && (
          <PasswordResultCard result={result} />
        )}

        <View style={styles.infoCard}>
          <ShieldCheck
            size={23}
            color={COLORS.success}
          />

          <View style={styles.infoTextContainer}>
            <Text style={styles.infoTitle}>
              Your Privacy Matters
            </Text>

            <Text style={styles.infoDescription}>
              Password analysis runs locally on your device.
              The password itself is never sent or stored; only the strength
              score and result category are saved in Firestore history.
            </Text>
          </View>
        </View>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>
            Password Security Tips
          </Text>

          <Text style={styles.tip}>
            • Use at least 12 characters.
          </Text>

          <Text style={styles.tip}>
            • Avoid names and predictable patterns.
          </Text>

          <Text style={styles.tip}>
            • Use a unique password for every account.
          </Text>

          <Text style={styles.tip}>
            • Consider using a trusted password manager.
          </Text>
        </View>

        <Text style={styles.disclaimer}>
          This tool provides a basic local strength assessment.
          It cannot guarantee that a password has never been
          exposed or that it is completely secure.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: PAGE_GUTTER,
    paddingTop: 10,
    paddingBottom: 35,
  },
  headingContainer: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 25,
  },
  iconContainer: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  inputCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    height: 52,
    color: COLORS.text,
    fontSize: 14,
  },
  eyeButton: {
    padding: 8,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    height: 52,
    borderRadius: 12,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  clearButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 15,
    padding: 8,
  },
  clearText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  messageBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
    gap: 8,
  },
  messageText: {
    color: COLORS.danger,
    fontSize: 13,
    flex: 1,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  infoDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 19,
  },
  tipsCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 15,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tipsTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  tip: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 25,
  },
  disclaimer: {
    color: COLORS.textSecondary,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 18,
    textAlign: 'center',
  },
});
