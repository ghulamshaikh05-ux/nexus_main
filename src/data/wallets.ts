import { Wallet, PaymentMethod } from '../types';

export const wallets: Wallet[] = [
  {
    userId: '1', // Sarah Johnson (Entrepreneur)
    balance: 28500,
    currency: 'USD',
    availableBalance: 28000,
    pendingBalance: 500,
    lastUpdated: '2024-01-28T16:45:00Z'
  },
  {
    userId: '2', // Michael Chen (Investor)
    balance: 75000,
    currency: 'USD',
    availableBalance: 75000,
    pendingBalance: 0,
    lastUpdated: '2024-01-20T14:35:00Z'
  },
  {
    userId: '3', // Another entrepreneur
    balance: 15000,
    currency: 'USD',
    availableBalance: 15000,
    pendingBalance: 0,
    lastUpdated: '2024-01-15T12:00:00Z'
  }
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'pm_1',
    userId: '1',
    type: 'card',
    name: 'Visa **** 4242',
    lastFour: '4242',
    isDefault: true,
    expiryDate: '12/26',
    brand: 'visa'
  },
  {
    id: 'pm_2',
    userId: '1',
    type: 'bank',
    name: 'Chase Business Checking',
    lastFour: '1234',
    isDefault: false
  },
  {
    id: 'pm_3',
    userId: '2',
    type: 'card',
    name: 'Mastercard **** 8888',
    lastFour: '8888',
    isDefault: true,
    expiryDate: '08/27',
    brand: 'mastercard'
  },
  {
    id: 'pm_4',
    userId: '2',
    type: 'paypal',
    name: 'PayPal - michael@vcinnovate.com',
    isDefault: false
  }
];

export const getWalletForUser = (userId: string): Wallet | undefined => {
  return wallets.find(wallet => wallet.userId === userId);
};

export const getPaymentMethodsForUser = (userId: string): PaymentMethod[] => {
  return paymentMethods.filter(pm => pm.userId === userId);
};
