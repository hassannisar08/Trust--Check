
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
  MessageSquareWarning,
  ScanLine,
  Trash2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react-native';

import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';
import { recordScanHistory } from '../../firebase/scanHistory';

import { scanSms } from './smsScanner';
import type { SmsScanResult } from './types';

import SmsResultCard from './SmsResultCard';

export default function SmsScannerScreen() {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<SmsScanResult | null>(null);
  const [error, setError] = useState('');

  const handleScan = async () => {
    setError('');

    let scanResult: SmsScanResult;
    try {
      scanResult = scanSms(message);
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to analyze this message.',
      );
      return;
    }

    setResult(scanResult);
    try {
      await recordScanHistory({
        scanType: 'SMS',
        score: scanResult.riskScore,
        riskLevel: scanResult.riskLevel,
      });
    } catch (err) {
      setError(
        `Analysis completed, but history could not be saved: ${
          err instanceof Error ? err.message : 'Please try again.'
        }`,
      );
    }
  };

  const handleClear = () => {
    setMessage('');
    setResult(null);
    setError('');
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
            <MessageSquareWarning
              size={30}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.title}>
            SMS Scam Detector
          </Text>

          <Text style={styles.subtitle}>
            Analyze suspicious SMS messages and identify
            common scam indicators.
          </Text>
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.label}>
            Paste Your SMS Message
          </Text>

          <TextInput
            style={styles.messageInput}
            placeholder="Paste or type your SMS message here..."
            placeholderTextColor={COLORS.textSecondary}
            value={message}
            onChangeText={(value) => {
              setMessage(value);
              setResult(null);
              setError('');
            }}
            multiline
            textAlignVertical="top"
            autoCapitalize="sentences"
            autoCorrect={false}
          />

          <Text style={styles.characterCount}>
            {message.length} characters
          </Text>

          <TouchableOpacity
            style={styles.scanButton}
            onPress={handleScan}
            activeOpacity={0.8}
          >
            <ScanLine size={20} color="#FFFFFF" />

            <Text style={styles.scanButtonText}>
              Analyze SMS
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            activeOpacity={0.7}
          >
            <Trash2
              size={16}
              color={COLORS.textSecondary}
            />

            <Text style={styles.clearText}>
              Clear Message
            </Text>
          </TouchableOpacity>

          {error !== '' && (
            <View style={styles.errorBox}>
              <AlertCircle
                size={18}
                color={COLORS.danger}
              />

              <Text style={styles.errorText}>
                {error}
              </Text>
            </View>
          )}
        </View>

        {result !== null && (
          <SmsResultCard result={result} />
        )}

        <View style={styles.privacyCard}>
          <ShieldCheck
            size={24}
            color={COLORS.success}
          />

          <View style={styles.privacyContent}>
            <Text style={styles.privacyTitle}>
              Your Privacy Matters
            </Text>

            <Text style={styles.privacyDescription}>
              SMS analysis runs locally. Only the scan type, score and risk
              level are saved to your private Firestore history; message text
              stays on your device.
            </Text>
          </View>
        </View>

        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>
            SMS Safety Tips
          </Text>

          <Text style={styles.tip}>
            • Never share your OTP or banking PIN.
          </Text>

          <Text style={styles.tip}>
            • Avoid unexpected prize and lottery links.
          </Text>

          <Text style={styles.tip}>
            • Verify suspicious messages with official sources.
          </Text>

          <Text style={styles.tip}>
            • Never send money because of an urgent SMS.
          </Text>
        </View>

        <Text style={styles.disclaimer}>
          This scanner uses basic pattern matching.
          It may miss scams or flag legitimate messages.
          Always verify suspicious messages independently.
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
  messageInput: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    minHeight: 145,
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 21,
    width: '100%',
  },
  characterCount: {
    color: COLORS.textSecondary,
    fontSize: 11,
    textAlign: 'right',
    marginTop: 8,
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
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
    gap: 8,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 13,
    flex: 1,
  },
  privacyCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  privacyContent: {
    flex: 1,
  },
  privacyTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  privacyDescription: {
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
