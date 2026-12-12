import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Bot,
} from 'lucide-react-native';
import ToolCard, { TOOL_ICONS } from '../../components/ToolCard';
import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';
import type { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  const openTool = (
    title: string,
    description: string,
    category: string,
  ) => {
    navigation.navigate('ToolScreen', {
      title,
      description,
      category,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>WELCOME TO</Text>
            <Text style={styles.logo}>TRUST<Text style={styles.logoAccent}>CHECK</Text></Text>
          </View>

          <View style={styles.headerIcon}>
            <ShieldCheck size={27} color={COLORS.primary} />
          </View>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <ShieldCheck size={32} color={COLORS.success} />
          </View>

          <Text style={styles.heroTitle}>
            Your Digital Safety Starts Here
          </Text>

          <Text style={styles.heroDescription}>
            Check suspicious links, passwords, messages and emails
            with simple security tools.
          </Text>

          <View style={styles.statusRow}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>4 Security Tools Available</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Security Tools</Text>
            <Text style={styles.sectionSubtitle}>
              Choose what you want to check
            </Text>
          </View>
        </View>

        <ToolCard
          title="URL Scanner"
          description="Check suspicious website links"
          icon={TOOL_ICONS.url}
          color={COLORS.primary}
          onPress={() => openTool(
            'URL Scanner',
            'Analyze a website link for suspicious indicators.',
            'url',
          )}
        />

        <ToolCard
          title="Password Checker"
          description="Evaluate password strength locally"
          icon={TOOL_ICONS.password}
          color={COLORS.success}
          onPress={() => openTool(
            'Password Checker',
            'Check password strength without sending your password to a server.',
            'password',
          )}
        />

        <ToolCard
          title="SMS Scam Detector"
          description="Look for suspicious message patterns"
          icon={TOOL_ICONS.sms}
          color={COLORS.warning}
          onPress={() => openTool(
            'SMS Scam Detector',
            'Analyze message text for common scam warning signs.',
            'sms',
          )}
        />

        <ToolCard
          title="Email Security Checker"
          description="Review suspicious email content"
          icon={TOOL_ICONS.email}
          color={COLORS.danger}
          onPress={() => openTool(
            'Email Security Checker',
            'Review email content for phishing indicators.',
            'email',
          )}
        />

        <TouchableOpacity
          style={styles.aiCard}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('ChatScreen')}
        >
          <View style={styles.aiIcon}>
            <Bot size={28} color="#FFFFFF" />
          </View>

          <View style={styles.aiContent}>
            <View style={styles.aiLabelRow}>
              <Text style={styles.aiTitle}>AI Security Advisor</Text>
              <Sparkles size={16} color="#D8C7FF" />
            </View>
            <Text style={styles.aiDescription}>
              Get cybersecurity guidance from your AI assistant.
            </Text>
          </View>

          <ArrowUpRight size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.footer}>
          TRUSTCHECK • Stay Alert. Stay Secure.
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
    paddingTop: 8,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    marginTop: 8,
  },
  greeting: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  logo: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 4,
    letterSpacing: 1,
  },
  logoAccent: {
    color: COLORS.primary,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    marginBottom: 28,
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#16C78418',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 29,
  },
  heroDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 18,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 8,
  },
  statusText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  aiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    borderRadius: 18,
    padding: 17,
    marginTop: 10,
  },
  aiIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#FFFFFF22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiContent: {
    flex: 1,
    marginHorizontal: 12,
  },
  aiLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  aiTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    flexShrink: 1,
  },
  aiDescription: {
    color: '#E7DDFF',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  footer: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 10,
    marginTop: 26,
  },
});
