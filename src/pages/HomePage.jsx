import React from 'react'
import { Link } from 'react-router-dom'
import { Play, Users, Trophy, Star, ArrowRight } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const HomePage = () => {
  const features = [
    {
      icon: Play,
      title: "Real-Time Match Experience",
      description: "Live scores, play-by-play commentary, and immediate post-match analysis.",
      color: "text-primary"
    },
    {
      icon: Star,
      title: "Exclusive Content",
      description: "Player interviews, training sessions, and behind-the-scenes access.",
      color: "text-accent"
    },
    {
      icon: Users,
      title: "Youth Programs",
      description: "Easy registration and booking for youth training sessions.",
      color: "text-primary"
    },
    {
      icon: Trophy,
      title: "Community Hub",
      description: "Interactive timeline and fan-generated content sharing.",
      color: "text-accent"
    }
  ]

  const pricingTiers = [
    {
      name: "Free",
      price: "Free",
      features: ["Basic match updates", "Limited content access", "Community participation"],
      buttonText: "Get Started",
      variant: "outline"
    },
    {
      name: "Fan",
      price: "$5/month",
      features: ["Live match updates", "All exclusive content", "Youth program booking", "Premium community features"],
      buttonText: "Start Free Trial",
      variant: "primary",
      popular: true
    },
    {
      name: "Sponsor",
      price: "$50/month",
      features: ["All Fan features", "Sponsor analytics dashboard", "Premium brand visibility", "Direct club contact"],
      buttonText: "Contact Sales",
      variant: "secondary"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-purple text-white py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Sports fans, for five years over ten news and exclusive content from fanclub clubs.
              </h1>
              <p className="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed">
                Get live match updates, exclusive behind-the-scenes content, and connect with your sports community like never before.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="secondary" size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                  <Link to="/dashboard" className="flex items-center">
                    Start for free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Watch Demo
                </Button>
              </div>
            </div>
            
            {/* Mobile App Mockup */}
            <div className="relative animate-fade-in">
              <div className="relative mx-auto w-64 sm:w-80">
                <div className="bg-white rounded-3xl p-2 shadow-2xl">
                  <div className="bg-gray-100 rounded-2xl p-4 space-y-4">
                    {/* Mock phone screen */}
                    <div className="bg-purple-600 rounded-xl p-4 text-white">
                      <div className="flex justify-between items-center mb-4">
                        <div className="text-sm font-medium">Live Match</div>
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">FC United 2-1 City FC</div>
                        <div className="text-sm opacity-75">89' - Final minutes!</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-3 flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
                        <div className="flex-1">
                          <div className="text-xs font-medium text-gray-900">Player Interview</div>
                          <div className="text-xs text-gray-500">Exclusive content</div>
                        </div>
                      </div>
                      
                      <div className="bg-white rounded-lg p-3 flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-500 rounded-full"></div>
                        <div className="flex-1">
                          <div className="text-xs font-medium text-gray-900">Youth Training</div>
                          <div className="text-xs text-gray-500">Available spots: 5</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Everything your club needs
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From live match coverage to youth program management, ClubConnect provides all the tools to engage your fanbase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-modal transition-shadow">
                <Card.Content className="p-6">
                  <div className={`inline-flex p-3 rounded-full bg-gray-100 ${feature.color} mb-4`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {feature.description}
                  </p>
                </Card.Content>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Choose your subscription
            </h2>
            <p className="text-lg text-text-secondary">
              Flexible plans that grow with your club's needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card 
                key={index} 
                className={`relative ${tier.popular ? 'ring-2 ring-primary shadow-modal' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <Card.Header className="text-center">
                  <h3 className="text-xl font-bold text-text-primary">{tier.name}</h3>
                  <div className="mt-4">
                    <span className="text-3xl font-bold text-text-primary">{tier.price}</span>
                  </div>
                </Card.Header>

                <Card.Content>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button 
                    variant={tier.variant} 
                    className="w-full"
                  >
                    <Link to="/dashboard">
                      {tier.buttonText}
                    </Link>
                  </Button>
                </Card.Content>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to connect with your club?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Join thousands of fans already using ClubConnect to stay closer to their teams.
          </p>
          <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
            <Link to="/dashboard" className="flex items-center">
              Get started today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default HomePage