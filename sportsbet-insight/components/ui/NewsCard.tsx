import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import type { NewsArticle } from '@/types/domain';

interface Props { article: NewsArticle }

export function NewsCard({ article }: Props) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.meta}>{new Date(article.publishedAt).toLocaleString()} • {article.source}</Text>
        <Text style={styles.summary}>{article.summary}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: 8 },
  title: { fontSize: 16, fontWeight: 'bold' },
  meta: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  summary: { marginTop: 6, color: '#374151' },
});

export default NewsCard;
