import React from 'react'
import { Trophy } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-text-primary text-surface">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Trophy className="h-6 w-6" />
              <span className="text-lg font-bold">ClubConnect</span>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Your Ultimate Sports Club Fan Hub: Live Updates, Exclusive Content, and Community.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Features</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Live Matches</li>
              <li>Exclusive Content</li>
              <li>Youth Programs</li>
              <li>Community</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-300">
          <p>&copy; 2024 ClubConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer