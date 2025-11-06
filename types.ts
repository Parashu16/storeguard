
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'parent' | 'admin';
}

export enum BlockedCategory {
    BETTING = 'Betting',
    NUDITY = 'Nudity',
    MALWARE = 'Malware',
    OTHER = 'Other'
}

export interface BlockedLink {
  id: string;
  url: string;
  category: BlockedCategory;
  date: string;
}

export interface PieChartData {
    name: string;
    value: number;
    fill: string;
}

export interface BarChartData {
    name: string;
    blocked: number;
}
