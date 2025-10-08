import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card, ProgressBar } from 'react-native-paper';
import type { AIPick } from '@/types/domain';
import RiskBadge from './RiskBadge';

interface Props {
  pick: AIPick;
}

export function AIPickCard({ pick }: Props) {
  const title = `${pick.pickType.toUpperCase()} - ${pick.selection.toUpperCase()}`;
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <RiskBadge level={pick.riskLevel} />
        </View>
        <Text style={styles.rationale}>{pick.rationale}</Text>
        <Text style={styles.prob}>Win probability: {(pick.impliedWinProbability * 100).toFixed(0)}%</Text>
        <ProgressBar progress={pick.impliedWinProbability} style={styles.progress} />
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: 8 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: 'bold' },
  rationale: { marginTop: 6, color: '#374151' },
  prob: { marginTop: 8, fontSize: 12, color: '#6b7280' },
  progress: { marginTop: 4, height: 8, borderRadius: 4 },
});

export default AIPickCard;
