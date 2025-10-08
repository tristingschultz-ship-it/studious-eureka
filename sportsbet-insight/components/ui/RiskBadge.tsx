import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { RiskLevel } from '@/types/domain';
import { riskToColor } from '@/mocks/data';

interface Props {
  level: RiskLevel;
}

export function RiskBadge({ level }: Props) {
  const color = riskToColor(level);
  return (
    <View style={[styles.badge, { backgroundColor: color }]}> 
      <Text style={styles.text}>{level.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default RiskBadge;
