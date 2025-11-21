export type Entry = {
  id: string | number;
  title: string;
  content: string; // HTML string
  mood: 'happy' | 'peaceful' | 'neutral' | 'sad' | 'frustrated' | 'excited' | 'anxious' | string;
  date: Date;
  updatedAt?: string | Date;
};