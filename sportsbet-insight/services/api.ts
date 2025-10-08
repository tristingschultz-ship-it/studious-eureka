import { AIPick, Game, NewsArticle } from '@/types/domain';
import { aiPicks, games, news } from '@/mocks/data';

const USE_MOCKS = process.env.EXPO_PUBLIC_USE_MOCKS !== 'false';

export interface ApiClient {
  listUpcomingGames(): Promise<Game[]>;
  listAIPicks(): Promise<AIPick[]>;
  listNews(params?: { q?: string; category?: NewsArticle['category'] }): Promise<NewsArticle[]>;
}

function mockDelay<T>(value: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const apiClient: ApiClient = {
  async listUpcomingGames() {
    if (USE_MOCKS) return mockDelay(games);
    return mockDelay(games);
  },
  async listAIPicks() {
    if (USE_MOCKS) return mockDelay(aiPicks);
    return mockDelay(aiPicks);
  },
  async listNews(params) {
    if (USE_MOCKS) {
      let filtered = news;
      if (params?.category) filtered = filtered.filter((n) => n.category === params.category);
      if (params?.q) {
        const q = params.q.toLowerCase();
        filtered = filtered.filter((n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q));
      }
      return mockDelay(filtered);
    }
    return mockDelay(news);
  },
};
