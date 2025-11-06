
import { BlockedLink, BlockedCategory, BarChartData, PieChartData } from './types';

export const UNSAFE_LINKS: string[] = ["bet365.com", "1xbet.com", "pornhub.com", "xxx.com", "malicious-site.net", "phishing-scam.org"];

export const MOCK_BLOCKED_LINKS: BlockedLink[] = [
  { id: '1', url: 'bet365.com/casino', category: BlockedCategory.BETTING, date: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() },
  { id: '2', url: 'xxx.com/video/latest', category: BlockedCategory.NUDITY, date: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() },
  { id: '3', url: 'malicious-site.net/download', category: BlockedCategory.MALWARE, date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: '4', url: '1xbet.com/live', category: BlockedCategory.BETTING, date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
  { id: '5', url: 'shady-link.info', category: BlockedCategory.MALWARE, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '6', url: 'another-bet-site.io', category: BlockedCategory.BETTING, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '7', url: 'explicit-content.org', category: BlockedCategory.NUDITY, date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() },
];

export const MOCK_PIE_CHART_DATA: PieChartData[] = [
    { name: 'Betting', value: 400, fill: '#8884d8' },
    { name: 'Nudity', value: 300, fill: '#82ca9d' },
    { name: 'Malware', value: 300, fill: '#ffc658' },
    { name: 'Other', value: 200, fill: '#ff8042' },
];

export const MOCK_BAR_CHART_DATA: BarChartData[] = [
    { name: 'Mon', blocked: 4 },
    { name: 'Tue', blocked: 3 },
    { name: 'Wed', blocked: 2 },
    { name: 'Thu', blocked: 2 },
    { name: 'Fri', blocked: 1 },
    { name: 'Sat', blocked: 3 },
    { name: 'Sun', blocked: 4 },
];
