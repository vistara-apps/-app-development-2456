import React, { useState } from 'react'
import { Trophy, Users, Calendar, TrendingUp, Play } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { usePaymentContext } from '../hooks/usePaymentContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

const DashboardPage = () => {
  const { user, isLoggedIn, login, subscriptionTier, upgradeSubscription } = useUser()
  const { processSubscription } = usePaymentContext()
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [isUpgrading, setIsUpgrading] = useState(false)
  const [loginForm, setLoginForm] = useState({ username: '', email: '' })

  const handleLogin = (e) => {
    e.preventDefault()
    setIsLoggingIn(true)
    
    // Simulate login
    setTimeout(() => {
      login({
        userId: 'user_123',
        username: loginForm.username || 'Sportsfan2024',
        email: loginForm.email || 'fan@example.com',
        subscriptionTier: 'free',
        createdAt: new Date().toISOString()
      })
      setIsLoggingIn(false)
    }, 1000)
  }

  const handleUpgrade = async (tier) => {
    try {
      setIsUpgrading(true)
      await processSubscription(tier)
      upgradeSubscription(tier)
    } catch (error) {
      console.error('Upgrade failed:', error)
      alert('Upgrade failed. Please try again.')
    } finally {
      setIsUpgrading(false)
    }
  }

  const stats = [
    { label: 'Matches Watched', value: '12', icon: Play, color: 'text-primary' },
    { label: 'Content Viewed', value: '34', icon: Trophy, color: 'text-accent' },
    { label: 'Community Posts', value: '8', icon: Users, color: 'text-primary' },
    { label: 'Programs Booked', value: '2', icon: Calendar, color: 'text-accent' }
  ]

  const recentActivity = [
    { type: 'match', title: 'Watched: FC United vs City FC', time: '2 hours ago' },
    { type: 'content', title: 'Viewed: Player Training Session', time: '1 day ago' },
    { type: 'community', title: 'Posted in Match Discussion', time: '2 days ago' },
    { type: 'booking', title: 'Booked Youth Training Session', time: '3 days ago' }
  ]

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background py-20">
        <div className="max-w-md mx-auto px-4">
          <Card variant="elevated">
            <Card.Header className="text-center">
              <Trophy className="h-12 w-12 text-primary mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-text-primary">Welcome to ClubConnect</h1>
              <p className="text-text-secondary mt-2">Sign in to access your fan dashboard</p>
            </Card.Header>

            <Card.Content>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Username
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your username"
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full"
                  disabled={isLoggingIn}
                >
                  {isLoggingIn ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>

              <p className="text-xs text-text-secondary text-center mt-4">
                Demo account - any username/email will work
              </p>
            </Card.Content>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary">
            Welcome back, {user.username}!
          </h1>
          <p className="text-text-secondary mt-1">
            Current plan: <span className="font-medium capitalize">{subscriptionTier}</span>
          </p>
        </div>

        {/* Subscription Upgrade */}
        {subscriptionTier === 'free' && (
          <Card className="mb-8 border-primary bg-blue-50">
            <Card.Content className="p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">
                    Unlock Premium Features
                  </h3>
                  <p className="text-text-secondary">
                    Get access to exclusive content, live match updates, and more!
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="primary"
                    onClick={() => handleUpgrade('fan')}
                    disabled={isUpgrading}
                  >
                    {isUpgrading ? 'Processing...' : 'Upgrade to Fan ($5/month)'}
                  </Button>
                </div>
              </div>
            </Card.Content>
          </Card>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <Card.Content className="p-6 text-center">
                <stat.icon className={`h-8 w-8 ${stat.color} mx-auto mb-2`} />
                <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </Card.Content>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card>
            <Card.Header>
              <h2 className="text-xl font-semibold text-text-primary flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Recent Activity
              </h2>
            </Card.Header>
            <Card.Content>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-3"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">
                        {activity.title}
                      </p>
                      <p className="text-xs text-text-secondary">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Content>
          </Card>

          {/* Quick Actions */}
          <Card>
            <Card.Header>
              <h2 className="text-xl font-semibold text-text-primary">Quick Actions</h2>
            </Card.Header>
            <Card.Content className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Play className="h-4 w-4 mr-2" />
                Watch Live Match
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Trophy className="h-4 w-4 mr-2" />
                Browse Exclusive Content
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="h-4 w-4 mr-2" />
                Book Youth Program
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Join Community Discussion
              </Button>
            </Card.Content>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage