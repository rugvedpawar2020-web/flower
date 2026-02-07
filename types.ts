
export interface RoseMessage {
  type: 'Red' | 'Pink' | 'White' | 'Yellow';
  meaning: string;
  poem: string;
}

export enum AppState {
  LOCKED = 'LOCKED',
  GARDEN = 'GARDEN',
  BLOOM = 'BLOOM',
  POEM = 'POEM'
}
