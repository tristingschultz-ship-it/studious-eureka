export type RiskLevel = 'low' | 'medium' | 'high';

export interface Team {
  id: string;
  name: string;
  city: string;
  abbreviation: string;
}

export interface Odds {
  moneylineHome: number;
  moneylineAway: number;
  spread: number;
  overUnder: number;
}

export interface GameStatsSummary {
  homeRecentForm: string;
  awayRecentForm: string;
  homeAvgPoints: number;
  awayAvgPoints: number;
  homeDefensiveRank: number;
  awayDefensiveRank: number;
  trends: string[];
}

export interface Game {
  id: string;
  league: string;
  startsAt: string; // ISO
  homeTeam: Team;
  awayTeam: Team;
  odds: Odds;
}

export interface AIPick {
  id: string;
  gameId: string;
  pickType: 'moneyline' | 'spread' | 'over' | 'under';
  selection: 'home' | 'away';
  impliedWinProbability: number; // 0..1
  riskLevel: RiskLevel;
  rationale: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishedAt: string; // ISO
  source: string;
  category: 'Team News' | 'Injury Reports' | 'Betting Tips' | 'Insider Stories';
  teams: string[]; // team abbreviations
}

export type SubscriptionStatus = 'free' | 'premium';

export interface BettingPickRecord {
  id: string;
  gameId: string;
  pickType: AIPick['pickType'];
  selection: AIPick['selection'];
  placedAt: string; // ISO
  result?: 'win' | 'loss' | 'push';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  subscription: SubscriptionStatus;
  bettingHistory: BettingPickRecord[];
}
