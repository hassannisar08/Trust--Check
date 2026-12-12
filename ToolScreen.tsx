
import React from 'react';
import {
  ShieldCheck,
} from 'lucide-react-native';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';
import type { RootStackParamList } from '../../navigation/types';

import UrlScannerScreen from '../urlScanner/UrlScannerScreen';
import PasswordScannerScreen from '../passwordChecker/PasswordScannerScreen';
import SmsScannerScreen from '../smsScanner/SmsScannerScreen';
import EmailScannerScreen from '../emailScanner/EmailScannerScreen';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ToolScreen'
>;

export default function ToolScreen({ route }: Props) {
  const { title, description, category } = route.params;

  // URL Scanner
  if (category === 'url') {
    return <UrlScannerScreen />;
  }

  // Password Checker
  if (category === 'password') {
    return <PasswordScannerScreen />;
  }

  // SMS Scam Detector
  if (category === 'sms') {
    return <SmsScannerScreen />;
  }
  if (category === 'email') {
    return <EmailScannerScreen />;
  }
  // Other tools - temporary placeholder
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <ShieldCheck color={COLORS.primary} size={36} />
          </View>

          <Text style={styles.title}>{title}</Text>

          <Text style={styles.description}>{description}</Text>

          <Text style={styles.info}>
            This tool is not available yet. Try one of the security scanners
            from the home screen.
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
    flexGrow: 1,
    justifyContent: 'center',
    padding: PAGE_GUTTER,
  },
  content: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconContainer: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
  },
  info: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 20,
  },
});
