import React from 'react';
import {
  Wallet as WalletIcon,
  DollarSign,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from './Card';
import { Wallet } from '../../types';

interface WalletBalanceProps {
  wallet: Wallet;
  className?: string;
}

export const WalletBalance: React.FC<WalletBalanceProps> = ({
  wallet,
  className = '',
}) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: wallet.currency,
    }).format(amount);
  };

  return (
    <Card
      className={`bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 ${className}`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <WalletIcon size={20} className="mr-2 text-blue-600" />
            Wallet Balance
          </h3>
          <TrendingUp size={16} className="text-green-600" />
        </div>
      </CardHeader>

      <CardBody>
        <div className="space-y-4">
          {/* Main Balance */}
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {formatCurrency(wallet.balance)}
            </div>
            <p className="text-sm text-gray-600">Total Balance</p>
          </div>

          {/* Balance Breakdown */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-100">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <DollarSign size={16} className="text-green-600 mr-1" />
                <span className="text-lg font-semibold text-green-700">
                  {formatCurrency(wallet.availableBalance)}
                </span>
              </div>
              <p className="text-xs text-gray-600">Available</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Clock size={16} className="text-orange-600 mr-1" />
                <span className="text-lg font-semibold text-orange-700">
                  {formatCurrency(wallet.pendingBalance)}
                </span>
              </div>
              <p className="text-xs text-gray-600">Pending</p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-center pt-2 border-t border-blue-100">
            <p className="text-xs text-gray-500">
              Last updated:{' '}
              {new Date(wallet.lastUpdated).toLocaleDateString()}
            </p>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
