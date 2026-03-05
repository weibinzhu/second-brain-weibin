export type MemoryType = 'conversation' | 'note' | 'idea' | 'bookmark' | 'task';

export interface Memory {
  id: string;
  title: string;
  content: string;
  type: MemoryType;
  date: string;
  tags: string[];
  source?: string;
}

export interface FilterState {
  query: string;
  types: MemoryType[];
  dateFrom?: string;
  dateTo?: string;
  tags: string[];
}
