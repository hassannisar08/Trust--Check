
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  BadgeCheck,
  KeyRound,
  Link2,
  Mail,
  MessageSquareWarning,
  ShieldCheck,
} from 'lucide-react-native';
import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';

const tips = [
  {
    icon: Link2,
    title: 'Check links before opening',
    description:
      'Read the full domain carefully. Be cautious of misspellings, shortened links, and unexpected login requests.',
    color: COLORS.primary,
  },
  {
    icon: KeyRound,
    title: 'Use unique passwords',
    description:
      'Use a long, unique password for every account. A trusted password manager can help you keep track.',
    color: COLORS.success,
  },
  {
    icon: MessageSquareWarning,
    title: 'Never share verification codes',
    description:
      'Banks and support teams should never ask you to send them an OTP, password, or recovery code.',
    color: COLORS.warning,
  },
  {
    icon: Mail,
    title: 'Verify unexpected messages',
    description:
      'Urgent requests for money or account details may be scams. Contact the person or company through an official channel.',
    color: COLORS.danger,
  },
  {
    icon: BadgeCheck,
    title: 'Turn on multi-factor authentication',
    description:
      'Add another sign-in step to important accounts, preferably using an authenticator app or security key.',
    color: COLORS.secondary,
  },
];

export default function TipsScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <ShieldCheck color={COLORS.success} size={28} />
        </View>
        <Text style={styles.title}>Security Tips</Text>
        <Text style={styles.subtitle}>
          Small habits that help protect your accounts and personal information.
        </Text>
      </View>

      {tips.map(({ icon: Icon, title, description, color }, index) => (
        <View key={title} style={styles.tipCard}>
          <View style={[styles.tipIcon, { backgroundColor: `${color}20` }]}>
            <Icon color={color} size={22} />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipNumber}>TIP {index + 1}</Text>
            <Text style={styles.tipTitle}>{title}</Text>
            <Text style={styles.tipDescription}>{description}</Text>
          </View>
        </View>
      ))}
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
    paddingTop: 20,
    paddingBottom: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  headerIcon: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    marginBottom: 14,
  },
  title: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
  },
  tipIcon: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    marginRight: 13,
  },
  tipContent: {
    flex: 1,
  },
  tipNumber: {
    color: COLORS.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  tipTitle: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '700',
    marginTop: 4,
  },
  tipDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
});
