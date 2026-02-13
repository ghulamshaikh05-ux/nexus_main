import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, DollarSign, Shield, AlertTriangle, Search } from 'lucide-react';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { getWalletForUser } from '../../data/wallets';
import { entrepreneurs, investors } from '../../data/users';

export const TransferPage: React.FC = () => {
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [recipientId, setRecipientId] = useState('');
  const [recipientSearch, setRecipientSearch] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!user) return null;

  const wallet = getWalletForUser(user.id);
  const allUsers = [...entrepreneurs, ...investors].filter(u => u.id !== user.id);

  const filteredUsers = allUsers.filter(user =>
    user.name.toLowerCase().includes(recipientSearch.toLowerCase()) ||
    user.email.toLowerCase().includes(recipientSearch.toLowerCase())
  );

  const selectedRecipient = allUsers.find(u => u.id === recipientId);

  const handleTransfer = async () => {
    if (!amount || !recipientId || !wallet) return;

    const transferAmount = parseFloat(amount);
    if (transferAmount > wallet.availableBalance) {
      alert('Insufficient funds!');
      return;
    }

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      alert('Transfer successful! (This is a simulation)');
      setAmount('');
      setRecipientId('');
      setRecipientSearch('');
    }, 2000);
  };

  const quickAmounts = [50, 100, 250, 500];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center space-x-4">
        <Link to="/payments">
          <Button variant="ghost" size="sm">
            <ArrowLeft size={16} className="mr-2" />
            Back to Payments
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Transfer Money</h1>
          <p className="text-gray-600">Send money to another user in the platform</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transfer Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-medium text-gray-900">Transfer Details</h2>
            </CardHeader>
            <CardBody className="space-y-6">
              {/* Recipient Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recipient
                </label>
                <div className="space-y-3">
                  {/* Search Input */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search size={18} className="text-gray-400" />
                    </div>
                    <Input
                      type="text"
                      value={recipientSearch}
                      onChange={(e) => setRecipientSearch(e.target.value)}
                      placeholder="Search by name or email..."
                      className="pl-10"
                    />
                  </div>

                  {/* Selected Recipient */}
                  {selectedRecipient && (
                    <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-700">
                            {selectedRecipient.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-blue-900">{selectedRecipient.name}</p>
                          <p className="text-sm text-blue-700">{selectedRecipient.email}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Recipient List */}
                  {!selectedRecipient && (
                    <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg">
                      {filteredUsers.length > 0 ? (
                        filteredUsers.slice(0, 5).map((user) => (
                          <div
                            key={user.id}
                            onClick={() => {
                              setRecipientId(user.id);
                              setRecipientSearch(user.name);
                            }}
                            className="p-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 cursor-pointer"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-gray-700">
                                  {user.name.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                <p className="text-xs text-gray-600">{user.email}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-4 text-center text-gray-500">
                          No users found
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Amount Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount to Transfer
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign size={18} className="text-gray-400" />
                  </div>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="pl-10 text-lg"
                    min="1"
                    step="0.01"
                  />
                </div>

                {/* Quick Amount Buttons */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {quickAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setAmount(amt.toString())}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                      disabled={wallet ? amt > wallet.availableBalance : true}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                {/* Available Balance */}
                {wallet && (
                  <p className="text-sm text-gray-600 mt-2">
                    Available balance: <span className="font-medium">${wallet.availableBalance.toLocaleString()}</span>
                  </p>
                )}
              </div>

              {/* Transfer Button */}
              <Button
                onClick={handleTransfer}
                disabled={!amount || !recipientId || isProcessing || !wallet || parseFloat(amount) > wallet.availableBalance}
                isLoading={isProcessing}
                className="w-full"
                size="lg"
              >
                {isProcessing ? 'Processing...' : `Transfer $${amount || '0.00'}`}
              </Button>
            </CardBody>
          </Card>
        </div>

        {/* Security Info */}
        <div className="space-y-6">
          <Card className="bg-blue-50 border-blue-200">
            <CardBody>
              <div className="flex items-start space-x-3">
                <Users size={20} className="text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-900">Platform Transfer</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Instant transfers between verified platform users with no fees.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardBody>
              <div className="flex items-start space-x-3">
                <Shield size={20} className="text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-green-900">Secure & Verified</h3>
                  <p className="text-sm text-green-700 mt-1">
                    All transfers are between verified users and fully protected.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-amber-50 border-amber-200">
            <CardBody>
              <div className="flex items-start space-x-3">
                <AlertTriangle size={20} className="text-amber-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-amber-900">Transfer Limits</h3>
                  <p className="text-sm text-amber-700 mt-1">
                    Daily transfer limit: $10,000. Monthly limit: $50,000.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
