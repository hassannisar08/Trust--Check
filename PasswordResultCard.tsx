
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import {
  ShieldCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
} from 'lucide-react-native';

import { COLORS } from '../../theme';
import type { PasswordScanResult } from './types';

type Props = {
  result: PasswordScanResult;
};

export default function PasswordResultCard({ result }: Props) {
  const getStrengthColor = () => {
    if (result.strength === 'Strong') return COLORS.success;
    if (result.strength === 'Medium') return COLORS.warning;
    return COLORS.danger;
  };

  const getStrengthIcon = () => {
    if (result.strength === 'Strong') {
      return <ShieldCheck size={25} color={COLORS.success} />;
    }

    if (result.strength === 'Medium') {
      return <AlertTriangle size={25} color={COLORS.warning} />;
    }

    return <XCircle size={25} color={COLORS.danger} />;
  };

  const strengthColor = getStrengthColor();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Password Analysis</Text>
        {getStrengthIcon()}
      </View>

      <View style={styles.scoreContainer}>
        <Text style={[styles.score, { color: strengthColor }]}>
          {result.score}/100
        </Text>

        <Text style={[styles.strength, { color: strengthColor }]}>
          {result.strength} Password
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              width: `${result.score}%`,
              backgroundColor: strengthColor,
            },
          ]}
        />
      </View>

      <Text style={styles.sectionTitle}>
        Security Checks
      </Text>

      {result.findings.map((finding, index) => (
        <View key={index} style={styles.finding}>
          {finding.passed ? (
            <CheckCircle2
              size={19}
              color={COLORS.success}
            />
          ) : (
            <XCircle
              size={19}
              color={COLORS.danger}
            />
          )}

          <View style={styles.findingText}>
            <Text style={styles.findingTitle}>
              {finding.title}
            </Text>
            <Text style={styles.description}>
              {finding.description}
            </Text>
          </View>
        </View>
      ))}

      <View style={styles.recommendation}>
        <Text style={styles.recommendationTitle}>
          Security Recommendation
        </Text>

        <Text style={styles.recommendationText}>
          {result.recommendation}
        </Text>
      </View>

      <Text style={styles.disclaimer}>
        This is a basic local password-strength assessment.
        It does not guarantee protection against attacks.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  heading: {
    flex: 1,
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
  },
  scoreContainer: {
    alignItems: 'center',
    marginVertical: 22,
  },
  score: {
    fontSize: 34,
    fontWeight: '800',
  },
  strength: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },
  progressBackground: {
    height: 9,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 10,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    borderRadius: 10,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 14,
  },
  finding: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  findingText: {
    flex: 1,
    marginLeft: 11,
  },
  findingTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  recommendation: {
    backgroundColor: COLORS.surfaceLight,
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  recommendationTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 7,
  },
  recommendationText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  disclaimer: {
    color: COLORS.textSecondary,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 16,
  },
});
