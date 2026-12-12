

import React, { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { COLORS, CONTENT_MAX_WIDTH, PAGE_GUTTER } from '../../theme';
import {
  subscribeToScanHistory,
  type ScanHistoryEntry,
} from '../../firebase/scanHistory';

export default function HistoryScreen() {
  const [entries, setEntries] = useState<ScanHistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    try {
      return subscribeToScanHistory(
        nextEntries => {
          setEntries(nextEntries);
          setErrorMessage('');
          setIsLoading(false);
        },
        error => {
          setErrorMessage(error.message);
          setIsLoading(false);
        },
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to load scan history.',
      );
      setIsLoading(false);
      return undefined;
    }
  }, []);

  const highRiskCount = entries.filter(entry => entry.riskLevel === 'High').length;
  const safeCount = entries.filter(entry => entry.riskLevel === 'Low').length;

  return (
    <View style={styles.container}>
      <FlatList
        data={entries}
        keyExtractor={entry => entry.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.title}>Scan History</Text>
              <Text style={styles.subtitle}>
                Your recent results are synced from Firestore.
              </Text>
            </View>

            <View style={styles.summaryContainer}>
              <SummaryCard value={entries.length} label="Total Scans" />
              <SummaryCard
                value={highRiskCount}
                label="High Risk"
                color={COLORS.danger}
              />
              <SummaryCard
                value={safeCount}
                label="Safe Results"
                color={COLORS.success}
              />
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
            </View>

            {isLoading && entries.length === 0 ? (
              <View style={styles.statusCard}>
                <ActivityIndicator color={COLORS.primary} />
                <Text style={styles.statusText}>Loading history...</Text>
              </View>
            ) : errorMessage !== '' ? (
              <View style={styles.errorCard}>
                <Text style={styles.errorTitle}>History unavailable</Text>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.entryCard}>
            <View style={styles.entryHeader}>
              <Text style={styles.entryType}>{item.scanType} Scan</Text>
              <Text
                style={[
                  styles.entryRisk,
                  {
                    color:
                      item.riskLevel === 'High'
                        ? COLORS.danger
                        : item.riskLevel === 'Medium'
                          ? COLORS.warning
                          : COLORS.success,
                  },
                ]}
              >
                {item.riskLevel} Risk
              </Text>
            </View>
            <Text style={styles.entryDetails}>
              Result score: {item.score}/100
            </Text>
            <Text style={styles.entryDate}>
              {item.createdAt
                ? item.createdAt.toDate().toLocaleString()
                : 'Saving timestamp...'}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          !isLoading && errorMessage === '' ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyEmoji}>📋</Text>
              <Text style={styles.emptyTitle}>No Scan History Yet</Text>
              <Text style={styles.emptyDescription}>
                Completed scans will appear here after they are saved to
                Firestore.
              </Text>
            </View>
          ) : undefined
        }
        ListFooterComponent={
          <View style={styles.privacyCard}>
            <Text style={styles.privacyIcon}>🔒</Text>
            <View style={styles.privacyContent}>
              <Text style={styles.privacyTitle}>Your Privacy Matters</Text>
              <Text style={styles.privacyDescription}>
                Only scan type, score, risk level and date are saved. URLs,
                passwords, email text and SMS content stay on your device.
              </Text>
            </View>
          </View>
        }
      />
    </View>
  );
}

function SummaryCard({
  value,
  label,
  color = COLORS.primary,
}: {
  value: number;
  label: string;
  color?: string;
}) {
  return (
    <View style={styles.summaryCard}>
      <Text style={[styles.summaryNumber, { color }]}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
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
    paddingTop: 12,
    paddingBottom: 35,
  },
  header: {
    marginTop: 12,
    marginBottom: 25,
  },
  title: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 7,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 30,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryNumber: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: '800',
  },
  summaryLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 7,
    textAlign: 'center',
  },
  sectionHeader: {
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
  statusCard: {
    minHeight: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 10,
  },
  errorCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.danger,
    padding: 16,
  },
  errorTitle: {
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: '700',
  },
  errorText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  entryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 11,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  entryType: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
    flexShrink: 1,
  },
  entryRisk: {
    fontSize: 12,
    fontWeight: '700',
    flexShrink: 0,
  },
  entryDetails: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 10,
  },
  entryDate: {
    color: COLORS.textSecondary,
    fontSize: 10,
    marginTop: 5,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 28,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 34,
    marginBottom: 18,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 10,
  },
  privacyCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 15,
    padding: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  privacyIcon: {
    fontSize: 23,
    marginRight: 12,
  },
  privacyContent: {
    flex: 1,
  },
  privacyTitle: {
    color: COLORS.success,
    fontSize: 14,
    fontWeight: '700',
  },
  privacyDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },
});
