import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import type { Game } from '@/types/domain';

interface Props {
  game: Game;
}

export function GameCard({ game }: Props) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.league}>{game.league}</Text>
        <Text style={styles.matchup}>
          {game.awayTeam.abbreviation} @ {game.homeTeam.abbreviation}
        </Text>
        <Text style={styles.time}>{new Date(game.startsAt).toLocaleString()}</Text>
        <View style={styles.row}>
          <Text>ML H: {game.odds.moneylineHome}</Text>
          <Text>ML A: {game.odds.moneylineAway}</Text>
        </View>
        <View style={styles.row}>
          <Text>Spread: {game.odds.spread}</Text>
          <Text>O/U: {game.odds.overUnder}</Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: 8 },
  league: { fontSize: 12, color: '#6b7280' },
  matchup: { fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  time: { fontSize: 12, color: '#6b7280', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
});

export default GameCard;
