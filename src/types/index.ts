export type Category = 'L' | 'S' | 'T' | 'C' | 'P' | 'G';

export type Session = {
  code: string;
  name: string;
  startAt: string;
  endAt: string;
  createdAt: string;
};

export type SessionState = 'PENDING' | 'ACTIVE' | 'EXPIRED' | 'NOT_FOUND';

export type SessionWithState = {
  state: SessionState;
  session?: Session;
};

export type Card = {
  id: string;
  category: Category;
  text: string;
};

export type CategoryMeta = {
  key: Category;
  name: string;
  hex: string;
};

export type LocalProgress = {
  sessionCode: string;
  checkedCardIds: string[];
  lastUpdatedAt: string;
};
