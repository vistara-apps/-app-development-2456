import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [subscriptionTier, setSubscriptionTier] = useState('free');

  const login = (userData) => {
    setUser(userData);
    setSubscriptionTier(userData.subscriptionTier || 'free');
    localStorage.setItem('clubconnect_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setSubscriptionTier('free');
    localStorage.removeItem('clubconnect_user');
  };

  const updateSubscription = (tier) => {
    setSubscriptionTier(tier);
    if (user) {
      const updatedUser = { ...user, subscriptionTier: tier };
      setUser(updatedUser);
      localStorage.setItem('clubconnect_user', JSON.stringify(updatedUser));
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('clubconnect_user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setSubscriptionTier(userData.subscriptionTier || 'free');
    }
  }, []);

  const value = {
    user,
    subscriptionTier,
    login,
    logout,
    updateSubscription,
    isAuthenticated: !!user,
    hasFanAccess: subscriptionTier === 'fan' || subscriptionTier === 'sponsor',
    hasSponsorAccess: subscriptionTier === 'sponsor',
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};