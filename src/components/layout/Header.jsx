import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Menu, X, Trophy } from 'lucide-react'
import { useUser } from '../../contexts/UserContext'
import Button from '../ui/Button'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const { user, isLoggedIn, logout } = useUser()

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Live Matches', href: '/live-matches', current: location.pathname === '/live-matches' },
    { name: 'Content', href: '/content', current: location.pathname === '/content' },
    { name: 'Youth Programs', href: '/youth-programs', current: location.pathname === '/youth-programs' },
    { name: 'Sponsors', href: '/sponsors', current: location.pathname === '/sponsors' },
  ]

  if (isLoggedIn) {
    navigation.unshift({ name: 'Dashboard', href: '/dashboard', current: location.pathname === '/dashboard' })
  }

  return (
    <header className="bg-surface shadow-card border-b border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Trophy className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-text-primary">ClubConnect</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors ${
                  item.current
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Auth & Wallet */}
          <div className="hidden md:flex items-center space-x-4">
            <ConnectButton />
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">
                  Welcome, {user?.username || 'User'}
                </span>
                <Button variant="ghost" onClick={logout} size="sm">
                  Logout
                </Button>
              </div>
            ) : (
              <Button variant="primary" size="sm">
                <Link to="/dashboard">Login</Link>
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium ${
                    item.current ? 'text-primary' : 'text-text-secondary'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <ConnectButton />
                {isLoggedIn ? (
                  <Button variant="ghost" onClick={logout} className="mt-2 w-full">
                    Logout
                  </Button>
                ) : (
                  <Button variant="primary" className="mt-2 w-full">
                    <Link to="/dashboard">Login</Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header