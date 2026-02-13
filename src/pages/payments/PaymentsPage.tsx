import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownToLine, ArrowUpFromLine, ArrowRightLeft, DollarSign, History, CreditCard } from 'lucide-react';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { PaymentCard } from '../../components/ui/PaymentCard';
import { TransactionTable } from '../../components/ui/TransactionTable';
import { WalletBalance } from '../../components/ui/WalletBalance';
import { useAuth } from '../../context/AuthContext';
import { getWalletForUser, getPaymentMethodsForUser } from '../../data/wallets';
import { transactions } from '../../data/transactions';

export const PaymentsPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'history'>('overview');

  if (!user) return null;

  const wallet = getWalletForUser(user.id);
  const paymentMethods = getPaymentMethodsForUser(user.id);
  const userTransactions = transactions.filter(t => t.userId === user.id).slice(0, 10); // Show last 10

  const paymentActions = [
    {
      title: 'Deposit Funds',
      description: 'Add money to your wallet from bank or card',
      icon: <ArrowDownToLine size={24} className="text-green-600" />,
      path: '/payments/deposit',
      variant: 'success' as const
    },
    {
      title: 'Withdraw Funds',
      description: 'Transfer money from wallet to your bank account',
      icon: <ArrowUpFromLine size={24} className="text-red-600" />,
      path: '/payments/withdraw',
      variant: 'default' as const
    },
    {
      title: 'Transfer Money',
      description: 'Send money to another user or entrepreneur',
      icon: <ArrowRightLeft size={24} className="text-blue-600" />,
      path: '/payments/transfer',
      variant: 'default' as const
    },
    {
      title: 'Fund a Deal',
      description: 'Invest in a startup through our secure platform',
      icon: <DollarSign size={24} className="text-purple-600" />,
      path: '/deals',
      variant: 'primary' as const
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-600">Manage your funds and transactions securely</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'history'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Transaction History
          </button>
        </nav>
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Wallet Balance */}
          {wallet && (
            <WalletBalance wallet={wallet} />
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentActions.map((action, index) => (
                  <Link key={index} to={action.path}>
                    <PaymentCard
                      title={action.title}
                      description={action.description}
                      icon={action.icon}
                      onClick={() => {}}
                      variant={action.variant}
                    />
                  </Link>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Payment Methods</h2>
              <Button variant="outline" size="sm">
                <CreditCard size={16} className="mr-2" />
                Add Method
              </Button>
            </CardHeader>
            <CardBody>
              {paymentMethods.length > 0 ? (
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <CreditCard size={20} className="text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{method.name}</p>
                          <p className="text-sm text-gray-600 capitalize">{method.type}</p>
                        </div>
                      </div>
                      {method.isDefault && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                          Default
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CreditCard size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600">No payment methods added</p>
                  <p className="text-sm text-gray-500 mt-1">Add a card or bank account to get started</p>
                </div>
              )}
            </CardBody>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Recent Transactions</h2>
              <Link to="/payments/history">
                <Button variant="outline" size="sm">
                  <History size={16} className="mr-2" />
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardBody>
              <TransactionTable transactions={userTransactions} />
            </CardBody>
          </Card>
        </>
      )}

      {activeTab === 'history' && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-medium text-gray-900">Transaction History</h2>
          </CardHeader>
          <CardBody>
            <TransactionTable transactions={userTransactions} />
          </CardBody>
        </Card>
      )}
    </div>
  );
};
