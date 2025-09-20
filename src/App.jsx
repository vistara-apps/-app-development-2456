import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { UserProvider } from './contexts/UserContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import LiveMatchesPage from './pages/LiveMatchesPage'
import ContentPage from './pages/ContentPage'
import YouthProgramsPage from './pages/YouthProgramsPage'
import SponsorsPage from './pages/SponsorsPage'
import DashboardPage from './pages/DashboardPage'

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/live-matches" element={<LiveMatchesPage />} />
              <Route path="/content" element={<ContentPage />} />
              <Route path="/youth-programs" element={<YouthProgramsPage />} />
              <Route path="/sponsors" element={<SponsorsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </UserProvider>
  )
}

export default App