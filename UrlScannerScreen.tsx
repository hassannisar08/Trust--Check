
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  Globe,
  Link,
  ShieldCheck,
  ScanLine,
  AlertCircle,
  Lock,
} from 'lucide-react-native';

import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';
import { recordScanHistory } from '../../firebase/scanHistory';
import { scanUrl } from './urlScanner';
import type { UrlScanResult } from './types';
import UrlResultCard from './UrlResultCard';

export default function UrlScannerScreen() {
  const [url, setUrl] = useState('');
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<UrlScanResult | null>(null);

  const handleScan = async () => {
    setMessage('');
    setResult(null);

    let scanResult: UrlScanResult;
    try {
      scanResult = scanUrl(url);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to analyze this URL.',
      );
      return;
    }

    setResult(scanResult);
    try {
      await recordScanHistory({
        scanType: 'URL',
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

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerIcon}>
        <Globe size={34} color={COLORS.primary} />
      </View>

      <Text style={styles.title}>URL Security Scanner</Text>

      <Text style={styles.subtitle}>
        Check website links for suspicious indicators before opening them.
      </Text>

      <View style={styles.infoCard}>
        <View style={styles.infoIcon}>
          <ShieldCheck size={23} color={COLORS.success} />
        </View>

        <View style={styles.infoContent}>
          <Text style={styles.infoTitle}>Stay protected online</Text>
          <Text style={styles.infoDescription}>
            Be careful with unknown links, fake websites and unexpected offers.
          </Text>
        </View>
      </View>

      <Text style={styles.label}>Website URL</Text>

      <View style={styles.inputContainer}>
        <Link size={20} color={COLORS.textSecondary} />

        <TextInput
          style={styles.input}
          placeholder="https://example.com"
          placeholderTextColor={COLORS.textSecondary}
          value={url}
          onChangeText={(value) => {
            setUrl(value);
            setMessage('');
            setResult(null);
          }}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
        />
      </View>

      <TouchableOpacity
        style={styles.scanButton}
        activeOpacity={0.85}
        onPress={handleScan}
      >
        <ScanLine size={20} color="#FFFFFF" />
        <Text style={styles.scanButtonText}>Analyze URL</Text>
      </TouchableOpacity>

      {message !== '' && (
        <View style={styles.messageCard}>
          <AlertCircle size={19} color={COLORS.warning} />
          <Text style={styles.messageText}>{message}</Text>
        </View>
      )}

      {result !== null && <UrlResultCard result={result} />}

      <View style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>Security Checklist</Text>

        <View style={styles.tipRow}>
          <Lock size={17} color={COLORS.success} />
          <Text style={styles.tipText}>
            Check for unusual website spelling.
          </Text>
        </View>

        <View style={styles.tipRow}>
          <Lock size={17} color={COLORS.success} />
          <Text style={styles.tipText}>
            Be cautious of unexpected login pages.
          </Text>
        </View>

        <View style={styles.tipRow}>
          <Lock size={17} color={COLORS.success} />
          <Text style={styles.tipText}>
            Never enter passwords on suspicious websites.
          </Text>
        </View>
      </View>

      <Text style={styles.disclaimer}>
        Note: A valid URL or HTTPS connection does not guarantee that a website is safe.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: PAGE_GUTTER,
    paddingTop: 10,
    paddingBottom: 35,
  },
  headerIcon: {
    width: 68,
    height: 68,
    borderRadius: 21,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 12,
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    paddingHorizontal: 4,
    marginTop: 17,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 9,
    marginBottom: 24,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 27,
  },
  infoIcon: {
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  infoDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },
  label: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 13,
    minHeight: 57,
  },
  input: {
    flex: 1,
    minWidth: 0,
    color: COLORS.text,
    fontSize: 14,
    marginLeft: 11,
    paddingVertical: 12,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    minHeight: 54,
    marginTop: 17,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    marginLeft: 10,
  },
  messageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    padding: 13,
    marginTop: 15,
  },
  messageText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 19,
    marginLeft: 10,
  },
  tipsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    marginTop: 27,
  },
  tipsTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 17,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  tipText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginLeft: 10,
    flex: 1,
  },
  disclaimer: {
    color: COLORS.textSecondary,
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 20,
  },
});
