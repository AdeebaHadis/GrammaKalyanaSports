export enum Sport {
  CRICKET = 'CRICKET',
  VOLLEYBALL = 'VOLLEYBALL',
  KABADDI = 'KABADDI'
}

export enum MatchStatus {
  UPCOMING = 'UPCOMING',
  LIVE = 'LIVE',
  COMPLETED = 'COMPLETED'
}

export interface Match {
  id: string;
  tournamentName: string;
  sport: Sport;
  teamA: string;
  teamB: string;
  status: MatchStatus;
  scorerId: string;
  score: any; // Dynamic based on sport
  createdAt: string;
  updatedAt: string;
}

export interface Player {
  id: string;
  name: string;
  role: string;
  stats: Record<string, any>;
  imageUrl: string;
}
