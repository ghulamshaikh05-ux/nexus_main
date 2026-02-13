import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, DollarSign, Shield, AlertTriangle } from 'lucide-react';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { getWalletForUser, getPaymentMethodsForUser } from '../../data/wallets';

export const DepositPage: React.FC = () => {
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!user) return null;

  const wallet = getWalletForUser(user.id);
  const paymentMethods = getPaymentMethodsForUser(user.id).filter(pm => pm.type === 'card' || pm.type === 'bank');

  const handleDeposit = async () => {
    if (!amount || !selectedMethod || !wallet) return;

    const depositAmount = parseFloat(amount);
    if (depositAmount < 10) {
      alert('Minimum deposit amount is $10!');
      return;
    }

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      alert('Deposit processed successfully! (This is a simulation)');
      setAmount('');
      setSelectedMethod('');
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
          <h1 className="text-2xl font-bold text-gray-900">Deposit Funds</h1>
          <p className="text-gray-600">Add money to your wallet from your bank account or card</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Deposit Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-medium text-gray-900">Deposit Details</h2>
            </CardHeader>
            <CardBody className="space-y-6">
              {/* Amount Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount to Deposit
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
                    min="10"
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
                    >
                      ${amt}
                    </button>
                  ))}
                </div>

                {/* Minimum Deposit */}
                <p className="text-sm text-gray-600 mt-2">
                  Minimum deposit: <span className="font-medium">$10.00</span>
                </p>
              </div>

              {/* Payment Method Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Payment Method
                </label>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedMethod === method.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          method.type === 'card' ? 'bg-blue-100' : 'bg-gray-100'
                        }`}>
                          {method.type === 'card' ? (
                            <CreditCard size={20} className="text-blue-600" />
                          ) : (
                            <div className="w-6 h-4 bg-gray-600 rounded"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{method.name}</p>
                          <p className="text-sm text-gray-600">
                            {method.type === 'card' ? 'Credit/Debit Card' : 'Bank Account'}
                          </p>
                        </div>
                        {method.isDefault && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                    </div>
                  ))}

                  {paymentMethods.length === 0 && (
                    <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg">
                      <div className="text-center">
                        <CreditCard size={24} className="mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">No payment methods added</p>
                        <p className="text-xs text-gray-500 mt-1">Add a card or bank account in your payment settings</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Deposit Button */}
              <Button
                onClick={handleDeposit}
                disabled={!amount || !selectedMethod || isProcessing || parseFloat(amount) < 10}
                isLoading={isProcessing}
                className="w-full"
                size="lg"
              >
                {isProcessing ? 'Processing...' : `Deposit $${amount || '0.00'}`}
              </Button>
            </CardBody>
          </Card>
        </div>

        {/* Security Info */}
        <div className="space-y-6">
          <Card className="bg-green-50 border-green-200">
            <CardBody>
              <div className="flex items-start space-x-3">
                <Shield size={20} className="text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-green-900">Secure & Instant</h3>
                  <p className="text-sm text-green-700 mt-1">
                    Your deposits are processed securely and funds are available immediately.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardBody>
              <div className="flex items-start space-x-3">
                <AlertTriangle size={20} className="text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-900">Processing Information</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Card deposits are instant. Bank transfers may take 1-3 business days.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-sm font-medium text-gray-900">Deposit Limits</h3>
            </CardHeader>
            <CardBody className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Daily limit:</span>
                <span className="font-medium">$10,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Monthly limit:</span>
                <span className="font-medium">$50,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Processing fee:</span>
                <span className="font-medium">$0</span>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
