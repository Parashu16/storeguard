
import { UNSAFE_LINKS, MOCK_BLOCKED_LINKS } from '../constants';
import { User, BlockedLink } from '../types';

const SIMULATED_DELAY = 500;

// Mock database
let blockedLinks: BlockedLink[] = [...MOCK_BLOCKED_LINKS];

export const api = {
  checkLink: (url: string): Promise<{ status: 'safe' | 'blocked'; reason?: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isUnsafe = UNSAFE_LINKS.some(domain => url.includes(domain));
        if (isUnsafe) {
          resolve({ status: 'blocked', reason: 'Unsafe or inappropriate content' });
        } else {
          resolve({ status: 'safe' });
        }
      }, SIMULATED_DELAY);
    });
  },

  getBlockedHistory: (): Promise<BlockedLink[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...blockedLinks].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      }, SIMULATED_DELAY);
    });
  },

  login: (email: string, password: string): Promise<{ user: User; token: string }> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'parent@storeguard.com' && password === 'password123') {
          const user: User = {
            id: '1',
            name: 'Alex Parent',
            email: 'parent@storeguard.com',
            role: 'parent',
          };
          resolve({ user, token: 'fake-jwt-token' });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, SIMULATED_DELAY);
    });
  },
};
