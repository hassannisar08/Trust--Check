import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ShieldCheck, Sparkles } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';

export default function SplashScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.glow} />
        <View style={styles.content}>
          <View style={styles.brandRow}>
            <View style={styles.logoMark}>
              <ShieldCheck color={COLORS.success} size={38} strokeWidth={2.2} />
            </View>
            <View style={styles.brandCopy}>
              <Text style={styles.eyebrow}>YOUR DIGITAL SAFETY</Text>
              <Text style={styles.logo}>
                TRUST<Text style={styles.logoAccent}>CHECK</Text>
              </Text>
            </View>
          </View>

          <View style={styles.hero}>
            <View style={styles.sparkle}>
              <Sparkles color={COLORS.primary} size={20} />
            </View>
            <Text style={styles.title}>A safer choice starts with a check.</Text>
            <Text style={styles.subtitle}>
              Check links, messages, emails and passwords before you trust them.
            </Text>
          </View>

          <View style={styles.loading}>
            <ActivityIndicator color={COLORS.primary} size="small" />
            <Text style={styles.loadingText}>Preparing your protection...</Text>
          </View>
        </View>
        <Text style={styles.footer}>STAY ALERT. STAY SECURE.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    paddingHorizontal: PAGE_GUTTER,
    backgroundColor: COLORS.background,
  },
  glow: {
    position: 'absolute',
    top: '25%',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#168BFF10',
  },
  content: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignItems: 'center',
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  logoMark: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#16C78445',
    backgroundColor: '#16C78412',
  },
  brandCopy: {
    flex: 1,
    marginLeft: 14,
  },
  eyebrow: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  logo: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0.6,
    marginTop: 4,
  },
  logoAccent: {
    color: COLORS.primary,
  },
  hero: {
    alignItems: 'center',
    marginTop: 38,
  },
  sparkle: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#168BFF18',
    marginBottom: 16,
  },
  title: {
    color: COLORS.text,
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
  },
  loadingText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginLeft: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 18,
    color: COLORS.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },
});
