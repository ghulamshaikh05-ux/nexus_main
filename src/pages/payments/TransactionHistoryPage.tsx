import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Search } from 'lucide-react';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TransactionTable } from '../../components/ui/TransactionTable';
import { useAuth } from '../../context/AuthContext';
import { getTransactionsForUser } from '../../data/transactions';
import { TransactionType, TransactionStatus } from '../../types';

export const TransactionHistoryPage: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'all'>('all');

  if (!user) return null;

  const userTransactions = getTransactionsForUser(user.id);

  const filteredTransactions = userTransactions.filter((transaction) => {
    const matchesSearch =
      searchQuery === '' ||
      transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.reference?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const transactionTypes: TransactionType[] = ['deposit', 'withdraw', 'transfer', 'funding'];
  const transactionStatuses: TransactionStatus[] = ['pending', 'completed', 'failed', 'cancelled'];

  const exportTransactions = () => {
    // Simulate export functionality
    alert('Transaction history exported! (This is a simulation)');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/payments">
            <Button variant="ghost" size="sm">
              <ArrowLeft size={16} className="mr-2" />
              Back to Payments
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transaction History</h1>
            <p className="text-gray-600">View and manage all your transactions</p>
          </div>
        </div>

        <Button variant="outline" onClick={exportTransactions}>
          <Download size={16} className="mr-2" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <Input
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                startAdornment={<Search size={18} />}
                fullWidth
              />
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as TransactionType | 'all')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                {transactionTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as TransactionStatus | 'all')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Statuses</option>
                {transactionStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <div>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setTypeFilter('all');
                  setStatusFilter('all');
                }}
                fullWidth
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Transaction Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {userTransactions.filter(t => t.type === 'deposit').length}
            </div>
            <p className="text-sm text-gray-600">Deposits</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-red-600">
              {userTransactions.filter(t => t.type === 'withdraw').length}
            </div>
            <p className="text-sm text-gray-600">Withdrawals</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {userTransactions.filter(t => t.type === 'transfer').length}
            </div>
            <p className="text-sm text-gray-600">Transfers</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {userTransactions.filter(t => t.type === 'funding').length}
            </div>
            <p className="text-sm text-gray-600">Funding</p>
          </CardBody>
        </Card>
      </div>

      {/* Transaction Table */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-gray-900">
            Transactions ({filteredTransactions.length})
          </h2>
        </CardHeader>
        <CardBody>
          <TransactionTable transactions={filteredTransactions} />
        </CardBody>
      </Card>
    </div>
  );
};
