import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [subscriptionTier, setSubscriptionTier] = useState('free') // free, fan, sponsor

  const login = (userData) => {
    setUser(userData)
    setSubscriptionTier(userData.subscriptionTier || 'free')
  }

  const logout = () => {
    setUser(null)
    setSubscriptionTier('free')
  }

  const upgradeSubscription = (tier) => {
    setSubscriptionTier(tier)
    if (user) {
      setUser({ ...user, subscriptionTier: tier })
    }
  }

  return (
    <UserContext.Provider value={{
      user,
      subscriptionTier,
      login,
      logout,
      upgradeSubscription,
      isLoggedIn: !!user
    }}>
      {children}
    </UserContext.Provider>
  )
}