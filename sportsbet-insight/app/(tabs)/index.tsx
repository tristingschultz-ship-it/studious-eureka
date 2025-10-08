import React from 'react';
import { View, ScrollView } from 'react-native';
import { Text } from '@/components/Themed';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/services/api';
import GameCard from '@/components/ui/GameCard';
import AIPickCard from '@/components/ui/AIPickCard';
import NewsCard from '@/components/ui/NewsCard';
import type { Game, AIPick, NewsArticle } from '@/types/domain';

export default function HomeScreen() {
  const gamesQuery = useQuery<Game[]>({ queryKey: ['games'], queryFn: () => apiClient.listUpcomingGames() });
  const picksQuery = useQuery<AIPick[]>({ queryKey: ['picks'], queryFn: () => apiClient.listAIPicks() });
  const newsQuery = useQuery<NewsArticle[]>({ queryKey: ['news'], queryFn: () => apiClient.listNews() });

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 12 }}>Upcoming Games</Text>
      <View>
        {gamesQuery.data?.map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
      </View>

      <Text style={{ fontSize: 24, fontWeight: 'bold', marginVertical: 12 }}>AI Picks for the Week</Text>
      <View>
        {picksQuery.data?.map((p) => (
          <AIPickCard key={p.id} pick={p} />
        ))}
      </View>

      <Text style={{ fontSize: 24, fontWeight: 'bold', marginVertical: 12 }}>Breaking News</Text>
      <View>
        {newsQuery.data?.map((n) => (
          <NewsCard key={n.id} article={n} />
        ))}
      </View>
    </ScrollView>
  );
}
