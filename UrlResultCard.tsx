
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ShieldCheck, AlertTriangle, XCircle } from 'lucide-react-native';

import { COLORS } from '../../theme';
import type { UrlScanResult } from './types';

type Props = {
  result: UrlScanResult;
};

export default function UrlResultCard({ result }: Props) {
  const riskColor =
    result.riskLevel === 'High'
      ? COLORS.danger
      : result.riskLevel === 'Medium'
        ? COLORS.warning
        : COLORS.success;

  const RiskIcon =
    result.riskLevel === 'High'
      ? XCircle
      : result.riskLevel === 'Medium'
        ? AlertTriangle
        : ShieldCheck;

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <RiskIcon size={25} color={riskColor} />
        <Text style={[styles.level, { color: riskColor }]}>
          {result.riskLevel} Risk
        </Text>
      </View>

      <Text style={styles.score}>
        {result.riskScore}
        <Text style={styles.outOf}> / 100</Text>
      </Text>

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

      <Text style={styles.sectionTitle}>Security Findings</Text>

      {result.findings.map((finding, index) => {
        const color =
          finding.severity === 'danger'
            ? COLORS.danger
            : finding.severity === 'warning'
              ? COLORS.warning
              : COLORS.success;

        return (
          <View key={`${finding.title}-${index}`} style={styles.finding}>
            <View style={[styles.dot, { backgroundColor: color }]} />
            <View style={styles.findingContent}>
              <Text style={styles.findingTitle}>{finding.title}</Text>
              <Text style={styles.findingDescription}>
                {finding.description}
              </Text>
            </View>
          </View>
        );
      })}

      <View style={styles.recommendation}>
        <Text style={styles.recommendationTitle}>Recommendation</Text>
        <Text style={styles.recommendationText}>
          {result.recommendation}
        </Text>
      </View>

      <Text style={styles.disclaimer}>
        This result is based on local heuristic checks, not a guarantee of website safety.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    marginTop: 22,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  level: {
    fontSize: 17,
    fontWeight: '800',
  },
  score: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 15,
  },
  outOf: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  progressBackground: {
    height: 9,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 24,
  },
  progress: {
    height: '100%',
    borderRadius: 10,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 15,
  },
  finding: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginTop: 5,
    marginRight: 10,
  },
  findingContent: {
    flex: 1,
  },
  findingTitle: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
  },
  findingDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 4,
  },
  recommendation: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 14,
    marginTop: 5,
  },
  recommendationTitle: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 7,
  },
  recommendationText: {
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 19,
  },
  disclaimer: {
    color: COLORS.textSecondary,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 15,
  },
});
