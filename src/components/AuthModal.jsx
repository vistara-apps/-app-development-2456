import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import Modal from './ui/Modal';
import Button from './ui/Button';
import Input from './ui/Input';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
  });
  const { login } = useUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock authentication
    const userData = {
      userId: Date.now(),
      username: formData.username || formData.email.split('@')[0],
      email: formData.email,
      subscriptionTier: 'free',
      createdAt: new Date(),
    };
    
    login(userData);
    onClose();
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isLogin ? 'Sign In' : 'Create Account'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <Input
            label="Username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleInputChange}
            required
          />
        )}
        
        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
        
        <Input
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          required
        />
        
        <div className="flex flex-col space-y-3 pt-4">
          <Button type="submit" variant="primary" className="w-full">
            {isLogin ? 'Sign In' : 'Create Account'}
          </Button>
          
          <Button 
            type="button" 
            variant="ghost" 
            onClick={() => setIsLogin(!isLogin)}
            className="w-full"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AuthModal;