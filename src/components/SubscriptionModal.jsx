import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useNotifications } from '../contexts/NotificationContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import Modal from './ui/Modal';
import Button from './ui/Button';
import Card from './ui/Card';

const SubscriptionModal = ({ isOpen, onClose }) => {
  const { updateSubscription, subscriptionTier } = useUser();
  const { addNotification } = useNotifications();
  const { createSession } = usePaymentContext();
  const [selectedTier, setSelectedTier] = useState(null);
  const [processing, setProcessing] = useState(false);

  const tiers = [
    {
      id: 'fan',
      name: 'Super Fan',
      price: '$5',
      period: '/month',
      amount: '$5.00',
      features: ['Full live match experience', 'All exclusive content', 'Youth program booking', 'Priority support'],
    },
    {
      id: 'sponsor',
      name: 'Sponsor Partner',
      price: '$50',
      period: '/month',
      amount: '$50.00',
      features: ['Everything in Super Fan', 'Sponsor analytics dashboard', 'Featured placement', 'Custom promotions'],
    },
  ];

  const handleUpgrade = async (tier) => {
    setProcessing(true);
    try {
      // Use payment context for subscription
      await createSession(tier.amount);
      
      updateSubscription(tier.id);
      addNotification({
        type: 'success',
        title: 'Subscription Updated!',
        message: `You've successfully upgraded to ${tier.name}`,
      });
      onClose();
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Payment Failed',
        message: error.message || 'Please try again later',
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upgrade Your Subscription" className="sm:max-w-2xl">
      <div className="space-y-6">
        <p className="text-text-secondary">
          Choose a subscription tier to unlock exclusive features and content.
        </p>
        
        <div className="space-y-4">
          {tiers.map((tier) => (
            <Card 
              key={tier.id} 
              variant={selectedTier === tier.id ? 'elevated' : 'default'}
              className={`p-4 cursor-pointer transition-all ${
                selectedTier === tier.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedTier(tier.id)}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">{tier.name}</h3>
                  <div className="flex items-baseline">
                    <span className="text-2xl font-bold text-text-primary">{tier.price}</span>
                    <span className="text-text-secondary ml-1">{tier.period}</span>
                  </div>
                </div>
                <input
                  type="radio"
                  checked={selectedTier === tier.id}
                  onChange={() => setSelectedTier(tier.id)}
                  className="h-4 w-4 text-primary"
                />
              </div>
              
              <ul className="space-y-1 text-sm text-text-secondary">
                {tier.features.map((feature, index) => (
                  <li key={index}>• {feature}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        
        <div className="flex space-x-3 pt-4">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={() => {
              const tier = tiers.find(t => t.id === selectedTier);
              if (tier) handleUpgrade(tier);
            }}
            disabled={!selectedTier || processing}
            className="flex-1"
          >
            {processing ? 'Processing...' : 'Upgrade Now'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SubscriptionModal;