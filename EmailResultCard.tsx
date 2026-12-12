
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../../theme';
import type { EmailScanResult } from './types';

type Props = {
  result: EmailScanResult;
};

export default function EmailResultCard({ result }: Props) {
  const riskColor =
    result.riskLevel === 'High'
      ? COLORS.danger
      : result.riskLevel === 'Medium'
        ? COLORS.warning
        : COLORS.success;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Email Security Analysis
      </Text>

      <View style={styles.scoreContainer}>
        <Text style={[styles.score, { color: riskColor }]}>
          {result.riskScore}/100
        </Text>

        <Text style={[styles.riskLevel, { color: riskColor }]}>
          {result.riskLevel} Risk
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progress,
            {
              width: `${result.riskScore}%`,
              backgroundColor: riskColor,
            },
          ]}
        />
      </View>

      <Text style={styles.sectionTitle}>
        Detected Indicators
      </Text>

      {result.findings.map((finding, index) => (
        <View key={index} style={styles.finding}>
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor:
                  finding.severity === 'danger'
                    ? COLORS.danger
                    : finding.severity === 'warning'
                      ? COLORS.warning
                      : COLORS.primary,
              },
            ]}
          />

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
        This is a basic local pattern-based analysis.
        A low-risk result does not guarantee that an email is genuine.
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
  heading: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
    flexShrink: 1,
  },
  scoreContainer: {
    alignItems: 'center',
    marginVertical: 22,
  },
  score: {
    fontSize: 34,
    fontWeight: '800',
  },
  riskLevel: {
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
    alignItems: 'flex-start',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  findingText: {
    flex: 1,
    marginLeft: 12,
  },
  findingTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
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
