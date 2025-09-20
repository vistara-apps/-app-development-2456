import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { NotificationProvider } from './contexts/NotificationContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LiveMatchesPage from './pages/LiveMatchesPage';
import ContentPage from './pages/ContentPage';
import YouthProgramsPage from './pages/YouthProgramsPage';
import SponsorsPage from './pages/SponsorsPage';
import CommunityPage from './pages/CommunityPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <UserProvider>
      <NotificationProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/matches" element={<LiveMatchesPage />} />
              <Route path="/content" element={<ContentPage />} />
              <Route path="/youth" element={<YouthProgramsPage />} />
              <Route path="/sponsors" element={<SponsorsPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </Layout>
        </Router>
      </NotificationProvider>
    </UserProvider>
  );
}

export default App;