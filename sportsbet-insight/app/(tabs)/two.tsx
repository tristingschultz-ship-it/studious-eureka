import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { Text } from '@/components/Themed';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/services/api';
import NewsCard from '@/components/ui/NewsCard';
import { SegmentedButtons, TextInput } from 'react-native-paper';
import type { NewsArticle } from '@/types/domain';

export default function NewsScreen() {
  const [category, setCategory] = useState<string | undefined>(undefined);
  const [query, setQuery] = useState('');
  const newsQuery = useQuery<NewsArticle[]>({
    queryKey: ['news', category, query],
    queryFn: () => apiClient.listNews({ category: category as any, q: query || undefined }),
  });

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 12 }}>News & Insider Stories</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search news" style={{ marginBottom: 8 }} />
      <SegmentedButtons
        value={category || 'All'}
        onValueChange={(v) => setCategory(v === 'All' ? undefined : v)}
        buttons={[
          { value: 'All', label: 'All' },
          { value: 'Team News', label: 'Team News' },
          { value: 'Injury Reports', label: 'Injuries' },
          { value: 'Betting Tips', label: 'Tips' },
          { value: 'Insider Stories', label: 'Insider' },
        ]}
        style={{ marginBottom: 8 }}
      />
      <View>
        {newsQuery.data?.map((n) => (
          <NewsCard key={n.id} article={n} />
        ))}
      </View>
    </ScrollView>
  );
}
