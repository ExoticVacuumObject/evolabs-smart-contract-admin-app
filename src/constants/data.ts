import { NavItem } from 'types';

//Info: The following data is used for the sidebar navigation and Cmd K bar.
export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/dashboard/overview',
    icon: 'dashboard',
    isActive: false,
    shortcut: ['d', 'd'],
    items: [] // Empty array as there are no child items for Dashboard
  },
  {
    title: 'Wallet Manager',
    url: '/dashboard/wallet',
    icon: 'wallet',
    shortcut: ['w', 'w'],
    isActive: false,
    items: [] // No child items
  },
  {
    title: 'Create Contract',
    url: '/dashboard/contract/create',
    icon: 'coin',
    shortcut: ['w', 'w'],
    isActive: false,
    items: [] // No child items
  },
  {
    title: 'Manage Contract',
    url: '/dashboard/contract/manage',
    icon: 'contract',
    shortcut: ['c', 'c'],
    isActive: false,
    items: [] // No child items
  },
];

export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'EvoLabs SBT Admin';
export const APP_DESCRIPTION =
  process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
  'EvoLabs ';
export const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000';

export const signInDefaultValues = {
  email: '',
  password: '',
};

export const USER_ROLES = process.env.USER_ROLES
  ? process.env.USER_ROLES.split(', ')
  : ['admin', 'user'];

export const CHAIN_IDS = {
  ETHEREUM: 1,
  ARBITRUM: 42161,
  OPTIMISM: 10,
}

export const CHAIN_NAMES = {
  [CHAIN_IDS.ETHEREUM]: "Ethereum",
  [CHAIN_IDS.ARBITRUM]: "Arbitrum",
  [CHAIN_IDS.OPTIMISM]: "Optimism",
}

export const CHAIN_RPC_URLS = {
  [CHAIN_IDS.ETHEREUM]: "https://eth-mainnet.g.alchemy.com/v2/your-api-key",
  [CHAIN_IDS.ARBITRUM]: "https://arb-mainnet.g.alchemy.com/v2/your-api-key",
  [CHAIN_IDS.OPTIMISM]: "https://opt-mainnet.g.alchemy.com/v2/your-api-key",
}

export const CHAIN_EXPLORERS = {
  [CHAIN_IDS.ETHEREUM]: "https://etherscan.io",
  [CHAIN_IDS.ARBITRUM]: "https://arbiscan.io",
  [CHAIN_IDS.OPTIMISM]: "https://optimistic.etherscan.io",
}

export const CHAIN_COLORS = {
  [CHAIN_IDS.ETHEREUM]: "#627EEA",
  [CHAIN_IDS.ARBITRUM]: "#28A0F0",
  [CHAIN_IDS.OPTIMISM]: "#FF0420",
}
