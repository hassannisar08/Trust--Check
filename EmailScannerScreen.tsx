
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
  Mail,
  ScanLine,
  Trash2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react-native';

import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';
import { recordScanHistory } from '../../firebase/scanHistory';

import { scanEmail } from './emailScanner';
import type { EmailScanResult } from './types';

import EmailResultCard from './EmailResultCard';

export default function EmailScannerScreen() {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<EmailScanResult | null>(null);
  const [message, setMessage] = useState('');

  const handleScan = async () => {
    setMessage('');
    setResult(null);

    let scanResult: EmailScanResult;
    try {
      scanResult = scanEmail(email);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.',
      );
      return;
    }

    setResult(scanResult);
    try {
      await recordScanHistory({
        scanType: 'Email',
        score: scanResult.riskScore,
        riskLevel: scanResult.riskLevel,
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
    setEmail('');
    setResult(null);
    setMessage('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Mail size={30} color={COLORS.primary} />
          </View>

          <Text style={styles.title}>
            Email Security Checker
          </Text>

          <Text style={styles.subtitle}>
            Analyze suspicious emails and identify
            potential phishing and scam indicators.
          </Text>
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.inputTitle}>
            Paste Email Content
          </Text>

          <Text style={styles.inputDescription}>
            Paste the email message you want to check.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Paste your suspicious email here..."
            placeholderTextColor={COLORS.textSecondary}
            value={email}
            onChangeText={text => {
              setEmail(text);
              setResult(null);
              setMessage('');
            }}
            multiline
            textAlignVertical="top"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TouchableOpacity
            style={styles.scanButton}
            onPress={handleScan}
            activeOpacity={0.8}
          >
            <ScanLine size={19} color="#FFFFFF" />

            <Text style={styles.scanButtonText}>
              Analyze Email
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            activeOpacity={0.8}
          >
            <Trash2 size={17} color={COLORS.textSecondary} />

            <Text style={styles.clearButtonText}>
              Clear Email
            </Text>
          </TouchableOpacity>

          {message !== '' && (
            <View style={styles.errorContainer}>
              <AlertCircle size={18} color={COLORS.danger} />

              <Text style={styles.errorText}>
                {message}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.privacyCard}>
          <ShieldCheck size={22} color={COLORS.success} />

          <View style={styles.privacyTextContainer}>
            <Text style={styles.privacyTitle}>
              Local Privacy Protection
            </Text>

            <Text style={styles.privacyDescription}>
              Email analysis runs locally. Only the scan type, score and risk
              level are saved to your private Firestore history; email text
              stays on your device.
            </Text>
          </View>
        </View>

        {result !== null && (
          <EmailResultCard result={result} />
        )}

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>
            Security Tip
          </Text>

          <Text style={styles.tipText}>
            Never share your passwords, OTPs or banking
            information through suspicious emails.
            Always verify the sender before clicking links.
          </Text>
        </View>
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
  header: {
    alignItems: 'center',
    marginBottom: 25,
    marginTop: 10,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 10,
  },
  inputCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
  },
  inputDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 6,
    marginBottom: 15,
  },
  input: {
    minHeight: 170,
    maxHeight: 260,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21,
    width: '100%',
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 9,
  },
  clearButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 13,
    marginTop: 5,
  },
  clearButtonText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 7,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#321725',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginLeft: 9,
    flex: 1,
  },
  privacyCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
  },
  privacyTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  privacyTitle: {
    color: COLORS.success,
    fontSize: 14,
    fontWeight: '700',
  },
  privacyDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  tipCard: {
    backgroundColor: COLORS.surfaceLight,
    padding: 16,
    borderRadius: 14,
    marginTop: 18,
  },
  tipTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  tipText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 7,
  },
});
