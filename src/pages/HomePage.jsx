import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Star, Users, Trophy, ArrowRight, Smartphone } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import AuthModal from '../components/AuthModal';
import SubscriptionModal from '../components/SubscriptionModal';

const HomePage = () => {
  const { isAuthenticated, subscriptionTier } = useUser();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [subscriptionModalOpen, setSubscriptionModalOpen] = useState(false);

  const features = [
    {
      icon: Play,
      title: 'Real-Time Match Experience',
      description: 'Live scores, play-by-play commentary, and instant highlights',
      color: 'text-green-500',
    },
    {
      icon: Star,
      title: 'Exclusive Content',
      description: 'Behind-the-scenes footage, player interviews, and premium articles',
      color: 'text-yellow-500',
    },
    {
      icon: Users,
      title: 'Youth Programs',
      description: 'Easy registration and booking for training sessions',
      color: 'text-blue-500',
    },
    {
      icon: Trophy,
      title: 'Community Hub',
      description: 'Connect with fellow fans and share your passion',
      color: 'text-purple-500',
    },
  ];

  const stats = [
    { label: 'Active Fans', value: '10,000+' },
    { label: 'Live Matches', value: '150+' },
    { label: 'Exclusive Content', value: '500+' },
    { label: 'Youth Members', value: '300+' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen gradient-purple flex items-center">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white bg-opacity-10 rounded-full animate-bounce-slow" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white bg-opacity-5 rounded-full animate-pulse-slow" />
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Sports fans, for{' '}
                <span className="text-yellow-300">five years</span> over{' '}
                <span className="text-green-300">ten news</span> and{' '}
                <span className="text-pink-300">exclusive content</span>{' '}
                from fantoble clubs.
              </h1>
              
              <p className="text-xl text-purple-100 max-w-lg">
                Your ultimate sports club fan hub with live updates, exclusive content, and community features.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                {!isAuthenticated ? (
                  <>
                    <Button 
                      variant="gradient" 
                      size="lg"
                      onClick={() => setAuthModalOpen(true)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
                    >
                      Get Started
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="border-white text-white hover:bg-white hover:text-purple-700"
                    >
                      Learn More
                    </Button>
                  </>
                ) : (
                  <Link to="/matches">
                    <Button variant="gradient" size="lg">
                      View Live Matches
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                )}
              </div>
              
              <div className="flex items-center space-x-8 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-purple-200">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10">
                <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl p-6 space-y-4">
                  <Smartphone className="h-8 w-8 text-white mb-4" />
                  <div className="space-y-3">
                    <div className="bg-white bg-opacity-30 rounded-lg p-3">
                      <div className="text-white font-semibold">Live Match</div>
                      <div className="text-purple-100 text-sm">City FC vs United - 2:1</div>
                    </div>
                    <div className="bg-white bg-opacity-30 rounded-lg p-3">
                      <div className="text-white font-semibold">Breaking News</div>
                      <div className="text-purple-100 text-sm">New signing announced!</div>
                    </div>
                    <div className="bg-white bg-opacity-30 rounded-lg p-3">
                      <div className="text-white font-semibold">Youth Program</div>
                      <div className="text-purple-100 text-sm">Register for training</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-80 animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-400 rounded-full opacity-80 animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Everything You Need as a Fan
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              From live match updates to exclusive behind-the-scenes content, 
              we've got everything to keep you connected to your club.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} variant="elevated" className="p-6 text-center hover:scale-105">
                <feature.icon className={`h-12 w-12 mx-auto mb-4 ${feature.color}`} />
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Tiers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Choose Your Fan Level
            </h2>
            <p className="text-xl text-text-secondary">
              Unlock more features and exclusive content with our subscription tiers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Free Fan',
                price: '$0',
                period: '/month',
                features: ['Basic live scores', 'Limited content access', 'Community features'],
                current: subscriptionTier === 'free',
              },
              {
                name: 'Super Fan',
                price: '$5',
                period: '/month',
                features: ['Full live match experience', 'All exclusive content', 'Youth program booking', 'Priority support'],
                current: subscriptionTier === 'fan',
                popular: true,
              },
              {
                name: 'Sponsor Partner',
                price: '$50',
                period: '/month',
                features: ['Everything in Super Fan', 'Sponsor analytics dashboard', 'Featured placement', 'Custom promotions'],
                current: subscriptionTier === 'sponsor',
              },
            ].map((tier, index) => (
              <Card 
                key={index} 
                variant={tier.popular ? 'elevated' : 'default'}
                className={`p-6 relative ${tier.popular ? 'ring-2 ring-primary' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-xl font-bold text-text-primary mb-2">{tier.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-text-primary">{tier.price}</span>
                    <span className="text-text-secondary">{tier.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, fIndex) => (
                      <li key={fIndex} className="text-text-secondary">{feature}</li>
                    ))}
                  </ul>
                  
                  <Button 
                    variant={tier.current ? 'secondary' : tier.popular ? 'primary' : 'outline'}
                    className="w-full"
                    disabled={tier.current}
                    onClick={() => !tier.current && setSubscriptionModalOpen(true)}
                  >
                    {tier.current ? 'Current Plan' : 'Upgrade Now'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
      />
      <SubscriptionModal 
        isOpen={subscriptionModalOpen} 
        onClose={() => setSubscriptionModalOpen(false)} 
      />
    </div>
  );
};

export default HomePage;