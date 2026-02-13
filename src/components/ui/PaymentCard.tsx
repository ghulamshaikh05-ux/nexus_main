import React from 'react';
import { CreditCard, Plus } from 'lucide-react';
import { Card, CardBody } from './Card';
import { Button } from './Button';

interface PaymentCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'primary' | 'success';
  className?: string;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({
  title,
  description,
  icon,
  onClick,
  variant = 'default',
  className = ''
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'border-blue-200 bg-blue-50 hover:bg-blue-100';
      case 'success':
        return 'border-green-200 bg-green-50 hover:bg-green-100';
      default:
        return 'border-gray-200 bg-white hover:bg-gray-50';
    }
  };

  return (
    <Card
      className={`cursor-pointer transition-all duration-200 ${getVariantStyles()} ${className}`}
      onClick={onClick}
    >
      <CardBody className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                {icon || <CreditCard size={24} className="text-gray-600" />}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {title}
              </h3>
              <p className="text-sm text-gray-600">
                {description}
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              className="p-2"
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
            >
              <Plus size={16} />
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
