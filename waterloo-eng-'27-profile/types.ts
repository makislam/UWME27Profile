export interface ChartDataPoint {
  name: string;
  value: number;
  label?: string;
}

export interface SectionData {
  title: string;
  description: string;
  data: ChartDataPoint[];
  type: 'pie' | 'bar' | 'line' | 'stat';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}