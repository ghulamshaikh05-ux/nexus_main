import { Transaction } from '../types';

export const transactions: Transaction[] = [
  {
    id: 'txn_1',
    userId: '1', // Sarah Johnson (Entrepreneur)
    type: 'deposit',
    amount: 5000,
    currency: 'USD',
    status: 'completed',
    description: 'Bank transfer deposit',
    createdAt: '2024-01-25T10:30:00Z',
    completedAt: '2024-01-25T10:35:00Z',
    reference: 'DEP-2024-001'
  },
  {
    id: 'txn_2',
    userId: '1',
    type: 'transfer',
    amount: 2000,
    currency: 'USD',
    status: 'completed',
    description: 'Transfer to John Smith',
    senderId: '1',
    receiverId: '3',
    createdAt: '2024-01-24T14:20:00Z',
    completedAt: '2024-01-24T14:25:00Z',
    reference: 'TRF-2024-001'
  },
  {
    id: 'txn_3',
    userId: '1',
    type: 'funding',
    amount: 15000,
    currency: 'USD',
    status: 'pending',
    description: 'Investment from Michael Chen',
    senderId: '2',
    receiverId: '1',
    dealId: 'deal_1',
    createdAt: '2024-01-23T09:15:00Z',
    reference: 'FND-2024-001'
  },
  {
    id: 'txn_4',
    userId: '2', // Michael Chen (Investor)
    type: 'withdraw',
    amount: 10000,
    currency: 'USD',
    status: 'completed',
    description: 'Wire transfer to bank',
    createdAt: '2024-01-22T16:45:00Z',
    completedAt: '2024-01-22T17:00:00Z',
    reference: 'WDR-2024-001'
  },
  {
    id: 'txn_5',
    userId: '2',
    type: 'funding',
    amount: 25000,
    currency: 'USD',
    status: 'completed',
    description: 'Investment in TechWave startup',
    senderId: '2',
    receiverId: '1',
    dealId: 'deal_2',
    createdAt: '2024-01-20T11:30:00Z',
    completedAt: '2024-01-20T11:35:00Z',
    reference: 'FND-2024-002'
  },
  {
    id: 'txn_6',
    userId: '1',
    type: 'deposit',
    amount: 8000,
    currency: 'USD',
    status: 'completed',
    description: 'Credit card deposit',
    createdAt: '2024-01-18T08:20:00Z',
    completedAt: '2024-01-18T08:25:00Z',
    reference: 'DEP-2024-002'
  },
  {
    id: 'txn_7',
    userId: '3', // Another entrepreneur
    type: 'deposit',
    amount: 3000,
    currency: 'USD',
    status: 'completed',
    description: 'PayPal deposit',
    createdAt: '2024-01-15T13:10:00Z',
    completedAt: '2024-01-15T13:15:00Z',
    reference: 'DEP-2024-003'
  },
  {
    id: 'txn_8',
    userId: '3',
    type: 'transfer',
    amount: 500,
    currency: 'USD',
    status: 'failed',
    description: 'Transfer to Sarah Johnson',
    senderId: '3',
    receiverId: '1',
    createdAt: '2024-01-14T15:45:00Z',
    reference: 'TRF-2024-002'
  }
];

export const getTransactionsForUser = (userId: string): Transaction[] => {
  return transactions.filter(t => t.userId === userId);
};

export const getTransactionById = (id: string): Transaction | undefined => {
  return transactions.find(t => t.id === id);
};
