import React, { useState } from 'react'
import { Lock, Star, Crown } from 'lucide-react'
import { useUser } from '../../contexts/UserContext'
import { usePaymentContext } from '../../hooks/usePaymentContext'
import Button from './Button'
import Card from './Card'

const SubscriptionGate = ({ 
  requiredTier, 
  children, 
  title = "Premium Content",
  description = "This content requires a subscription to access."
}) => {
  const { subscriptionTier, upgradeSubscription } = useUser()
  const { processSubscription } = usePaymentContext()
  const [isProcessing, setIsProcessing] = useState(false)

  const tierHierarchy = { free: 0, fan: 1, sponsor: 2 }
  const hasAccess = tierHierarchy[subscriptionTier] >= tierHierarchy[requiredTier]

  const tierInfo = {
    fan: {
      name: "Fan",
      price: "$5/month",
      icon: Star,
      color: "text-accent",
      benefits: ["Live match updates", "Exclusive content", "Community access"]
    },
    sponsor: {
      name: "Sponsor",
      price: "$50/month", 
      icon: Crown,
      color: "text-yellow-500",
      benefits: ["All Fan benefits", "Sponsor analytics", "Premium visibility", "Direct club contact"]
    }
  }

  const handleUpgrade = async (tier) => {
    try {
      setIsProcessing(true)
      await processSubscription(tier)
      upgradeSubscription(tier)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (hasAccess) {
    return children
  }

  const requiredTierInfo = tierInfo[requiredTier]
  const Icon = requiredTierInfo.icon

  return (
    <Card variant="elevated" className="max-w-md mx-auto my-8">
      <Card.Header className="text-center">
        <div className="flex justify-center mb-4">
          <div className={`p-3 rounded-full bg-gray-100 ${requiredTierInfo.color}`}>
            <Icon className="h-8 w-8" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-text-primary">{title}</h3>
        <p className="text-text-secondary mt-2">{description}</p>
      </Card.Header>

      <Card.Content>
        <div className="text-center mb-6">
          <p className="text-sm text-text-secondary mb-2">Requires {requiredTierInfo.name} subscription</p>
          <p className="text-2xl font-bold text-primary">{requiredTierInfo.price}</p>
        </div>

        <ul className="space-y-2 mb-6">
          {requiredTierInfo.benefits.map((benefit, index) => (
            <li key={index} className="flex items-center text-sm">
              <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
              {benefit}
            </li>
          ))}
        </ul>

        <Button 
          variant="primary" 
          className="w-full"
          onClick={() => handleUpgrade(requiredTier)}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : `Upgrade to ${requiredTierInfo.name}`}
        </Button>
      </Card.Content>
    </Card>
  )
}

export default SubscriptionGate