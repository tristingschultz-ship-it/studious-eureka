import { AIPick, Game, NewsArticle, RiskLevel, Team } from '@/types/domain';

const lakers: Team = { id: 't1', name: 'Lakers', city: 'Los Angeles', abbreviation: 'LAL' };
const warriors: Team = { id: 't2', name: 'Warriors', city: 'Golden State', abbreviation: 'GSW' };

export const games: Game[] = [
  {
    id: 'g1',
    league: 'NBA',
    startsAt: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
    homeTeam: lakers,
    awayTeam: warriors,
    odds: { moneylineHome: -135, moneylineAway: +120, spread: -2.5, overUnder: 229.5 },
  },
];

export const aiPicks: AIPick[] = [
  {
    id: 'p1',
    gameId: 'g1',
    pickType: 'spread',
    selection: 'home',
    impliedWinProbability: 0.62,
    riskLevel: 'medium',
    rationale: 'Home court advantage and recent defensive uptick vs. opponent back-to-back.',
  },
];

export const news: NewsArticle[] = [
  {
    id: 'n1',
    title: 'Star player questionable with ankle sprain',
    summary: 'Game-time decision could swing the spread.',
    content: 'Team reports mild sprain; probable but minutes may be limited.',
    publishedAt: new Date().toISOString(),
    source: 'InsiderWire',
    category: 'Injury Reports',
    teams: ['GSW'],
  },
];

export function riskToColor(risk: RiskLevel): string {
  switch (risk) {
    case 'low':
      return '#16a34a';
    case 'medium':
      return '#f59e0b';
    case 'high':
      return '#dc2626';
    default:
      return '#6b7280';
  }
}
