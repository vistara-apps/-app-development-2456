import React, { useState } from 'react'
import { Gift, ExternalLink, Tag, Clock, TrendingUp, Users } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const SponsorsPage = () => {
  const { subscriptionTier } = useUser()
  const [selectedOffer, setSelectedOffer] = useState(null)

  // Mock sponsors and offers data
  const sponsors = [
    {
      id: 1,
      name: 'SportGear Pro',
      logoUrl: '/api/placeholder/120/60',
      tier: 'premium',
      description: 'Premium sports equipment and apparel',
      website: 'https://sportgearpro.com',
      offers: [
        {
          id: 101,
          title: '20% Off Athletic Wear',
          description: 'Get 20% discount on all athletic clothing and accessories',
          code: 'CLUB20',
          discount: '20%',
          expiryDate: '2024-03-31',
          usageLimit: 100,
          redemptionCount: 45,
          category: 'Apparel'
        },
        {
          id: 102,
          title: 'Free Shipping on Orders $50+',
          description: 'Enjoy free shipping on all orders over $50',
          code: 'FREESHIP50',
          discount: 'Free Shipping',
          expiryDate: '2024-04-15',
          usageLimit: 200,
          redemptionCount: 89,
          category: 'Shipping'
        }
      ]
    },
    {
      id: 2,
      name: 'Healthy Eats',
      logoUrl: '/api/placeholder/120/60',
      tier: 'standard',
      description: 'Nutritious meals and supplements for athletes',
      website: 'https://healthyeats.com',
      offers: [
        {
          id: 201,
          title: 'Buy 2 Get 1 Free Protein Bars',
          description: 'Purchase any 2 protein bars and get the 3rd one free',
          code: 'PROTEIN321',
          discount: 'Buy 2 Get 1',
          expiryDate: '2024-03-15',
          usageLimit: 50,
          redemptionCount: 32,
          category: 'Nutrition'
        }
      ]
    },
    {
      id: 3,
      name: 'TechFit Solutions',
      logoUrl: '/api/placeholder/120/60',
      tier: 'premium',
      description: 'Fitness tracking and performance analytics',
      website: 'https://techfit.com',
      offers: [
        {
          id: 301,
          title: '30% Off Premium Subscription',
          description: 'Get 30% off your first year of TechFit Premium analytics',
          code: 'ANALYTICS30',
          discount: '30%',
          expiryDate: '2024-05-01',
          usageLimit: 25,
          redemptionCount: 8,
          category: 'Technology'
        }
      ]
    }
  ]

  // Flatten all offers for easier filtering
  const allOffers = sponsors.flatMap(sponsor => 
    sponsor.offers.map(offer => ({ ...offer, sponsor }))
  )

  const [selectedCategory, setSelectedCategory] = useState('all')
  
  const categories = [
    { id: 'all', name: 'All Offers' },
    { id: 'Apparel', name: 'Apparel' },
    { id: 'Nutrition', name: 'Nutrition' },
    { id: 'Technology', name: 'Technology' },
    { id: 'Shipping', name: 'Shipping' }
  ]

  const filteredOffers = selectedCategory === 'all' 
    ? allOffers 
    : allOffers.filter(offer => offer.category === selectedCategory)

  const handleRedeemOffer = (offer) => {
    setSelectedOffer(offer)
  }

  const copyCodeToClipboard = (code) => {
    navigator.clipboard.writeText(code)
    alert(`Code "${code}" copied to clipboard!`)
  }

  const getUsagePercentage = (used, total) => {
    return Math.round((used / total) * 100)
  }

  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Club Sponsors</h1>
          <p className="text-text-secondary">
            Exclusive offers and discounts from our official sponsors
          </p>
        </div>

        {/* Sponsors Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Our Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sponsors.map((sponsor) => (
              <Card key={sponsor.id}>
                <Card.Content className="p-6 text-center">
                  <div className="w-24 h-12 bg-gray-200 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-xs text-gray-500">Logo</span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {sponsor.name}
                  </h3>
                  <p className="text-sm text-text-secondary mb-4">
                    {sponsor.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      sponsor.tier === 'premium' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {sponsor.tier}
                    </span>
                    <span className="text-sm text-text-secondary">
                      {sponsor.offers.length} offer{sponsor.offers.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </Card.Content>
              </Card>
            ))}
          </div>
        </div>

        {/* Offers Section */}
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4 sm:mb-0">
              Available Offers
            </h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Offers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOffers.map((offer) => {
              const daysLeft = getDaysUntilExpiry(offer.expiryDate)
              const usagePercentage = getUsagePercentage(offer.redemptionCount, offer.usageLimit)
              
              return (
                <Card key={offer.id} className="hover:shadow-modal transition-shadow">
                  <Card.Header>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-2">
                        <Gift className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium text-text-primary">
                          {offer.sponsor.name}
                        </span>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        daysLeft > 7 ? 'bg-green-100 text-green-800' :
                        daysLeft > 3 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {offer.title}
                    </h3>
                    <p className="text-text-secondary text-sm">{offer.description}</p>
                  </Card.Header>

                  <Card.Content>
                    <div className="space-y-4">
                      {/* Discount Badge */}
                      <div className="text-center">
                        <span className="inline-block bg-primary text-white px-4 py-2 rounded-lg text-lg font-bold">
                          {offer.discount}
                        </span>
                      </div>

                      {/* Usage Stats */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-text-secondary">Usage</span>
                          <span className="text-text-primary">
                            {offer.redemptionCount}/{offer.usageLimit}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${usagePercentage}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Offer Details */}
                      <div className="flex items-center justify-between text-sm text-text-secondary">
                        <div className="flex items-center">
                          <Tag className="h-4 w-4 mr-1" />
                          <span>{offer.category}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{offer.expiryDate}</span>
                        </div>
                      </div>

                      <Button
                        variant="primary"
                        className="w-full"
                        onClick={() => handleRedeemOffer(offer)}
                        disabled={daysLeft <= 0 || offer.redemptionCount >= offer.usageLimit}
                      >
                        {daysLeft <= 0 ? 'Expired' :
                         offer.redemptionCount >= offer.usageLimit ? 'Fully Used' :
                         'Redeem Offer'}
                      </Button>
                    </div>
                  </Card.Content>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Sponsor Analytics (for sponsor tier users) */}
        {subscriptionTier === 'sponsor' && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Sponsor Analytics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <Card.Content className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-text-primary">2,340</div>
                  <div className="text-sm text-text-secondary">Total Offer Views</div>
                </Card.Content>
              </Card>
              
              <Card>
                <Card.Content className="p-6 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-text-primary">174</div>
                  <div className="text-sm text-text-secondary">Total Redemptions</div>
                </Card.Content>
              </Card>
              
              <Card>
                <Card.Content className="p-6 text-center">
                  <Gift className="h-8 w-8 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-text-primary">7.4%</div>
                  <div className="text-sm text-text-secondary">Conversion Rate</div>
                </Card.Content>
              </Card>
            </div>
          </div>
        )}

        {/* Offer Modal */}
        {selectedOffer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-lg max-w-md w-full">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary mb-1">
                      {selectedOffer.title}
                    </h3>
                    <p className="text-text-secondary text-sm">
                      by {selectedOffer.sponsor.name}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedOffer(null)}
                    className="text-text-secondary"
                  >
                    ✕
                  </Button>
                </div>

                <div className="text-center mb-6">
                  <div className="bg-primary text-white p-4 rounded-lg mb-4">
                    <div className="text-2xl font-bold">{selectedOffer.discount}</div>
                    <div className="text-sm opacity-90">Discount</div>
                  </div>
                  
                  <p className="text-text-secondary">{selectedOffer.description}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <div className="text-center">
                    <div className="text-sm text-text-secondary mb-1">Promo Code</div>
                    <div className="text-2xl font-mono font-bold text-text-primary tracking-wider">
                      {selectedOffer.code}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => copyCodeToClipboard(selectedOffer.code)}
                  >
                    Copy Code
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center"
                    onClick={() => window.open(selectedOffer.sponsor.website, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Visit {selectedOffer.sponsor.name}
                  </Button>
                </div>

                <div className="mt-4 text-xs text-text-secondary text-center">
                  Expires on {selectedOffer.expiryDate}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SponsorsPage