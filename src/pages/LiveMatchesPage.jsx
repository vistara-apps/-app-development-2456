import React, { useState, useEffect } from 'react'
import { Play, Pause, Clock, MapPin, Users, MessageCircle } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SubscriptionGate from '../components/ui/SubscriptionGate'

const LiveMatchesPage = () => {
  const { subscriptionTier } = useUser()
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [liveUpdates, setLiveUpdates] = useState([])

  // Mock live matches data
  const matches = [
    {
      id: 1,
      homeTeam: 'FC United',
      awayTeam: 'City FC',
      homeScore: 2,
      awayScore: 1,
      status: 'live',
      minute: 89,
      venue: 'Stadium Arena',
      attendance: '45,000'
    },
    {
      id: 2,
      homeTeam: 'Rangers FC',
      awayTeam: 'Athletic Club',
      homeScore: 0,
      awayScore: 0,
      status: 'halftime',
      minute: 45,
      venue: 'Central Park',
      attendance: '32,000'
    },
    {
      id: 3,
      homeTeam: 'United FC',
      awayTeam: 'Sports Club',
      homeScore: null,
      awayScore: null,
      status: 'upcoming',
      kickoff: '19:30',
      venue: 'Home Stadium',
      attendance: '38,000'
    }
  ]

  // Mock live updates
  const mockUpdates = [
    { id: 1, minute: 89, type: 'goal', team: 'FC United', player: 'Smith', description: 'Great finish from close range!' },
    { id: 2, minute: 76, type: 'substitution', team: 'City FC', player: 'Johnson → Williams', description: 'Tactical change' },
    { id: 3, minute: 68, type: 'yellow', team: 'FC United', player: 'Davis', description: 'Foul on the edge of the box' },
    { id: 4, minute: 45, type: 'goal', team: 'City FC', player: 'Brown', description: 'Equalizer just before halftime!' }
  ]

  useEffect(() => {
    if (selectedMatch && selectedMatch.status === 'live') {
      setLiveUpdates(mockUpdates)
    }
  }, [selectedMatch])

  const getStatusColor = (status) => {
    switch (status) {
      case 'live': return 'bg-red-500'
      case 'halftime': return 'bg-yellow-500'
      case 'upcoming': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status, minute, kickoff) => {
    switch (status) {
      case 'live': return `${minute}'`
      case 'halftime': return 'HT'
      case 'upcoming': return kickoff
      default: return status
    }
  }

  const hasLiveAccess = subscriptionTier === 'fan' || subscriptionTier === 'sponsor'

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Live Matches</h1>
          <p className="text-text-secondary">
            Follow your team's matches with real-time updates and commentary
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Matches List */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Today's Matches</h2>
            <div className="space-y-4">
              {matches.map((match) => (
                <Card 
                  key={match.id}
                  className={`cursor-pointer transition-all ${
                    selectedMatch?.id === match.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedMatch(match)}
                >
                  <Card.Content className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`flex items-center space-x-2`}>
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(match.status)} ${
                          match.status === 'live' ? 'animate-pulse' : ''
                        }`}></div>
                        <span className="text-sm font-medium">
                          {getStatusText(match.status, match.minute, match.kickoff)}
                        </span>
                      </div>
                      {match.status === 'live' && (
                        <Play className="h-4 w-4 text-red-500" />
                      )}
                    </div>

                    <div className="text-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-text-primary">{match.homeTeam}</span>
                        {match.status !== 'upcoming' && (
                          <span className="text-2xl font-bold text-text-primary">
                            {match.homeScore}
                          </span>
                        )}
                      </div>
                      
                      <div className="text-xs text-text-secondary mb-2">vs</div>
                      
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-text-primary">{match.awayTeam}</span>
                        {match.status !== 'upcoming' && (
                          <span className="text-2xl font-bold text-text-primary">
                            {match.awayScore}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-border">
                      <div className="flex items-center text-xs text-text-secondary space-x-3">
                        <div className="flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {match.venue}
                        </div>
                        <div className="flex items-center">
                          <Users className="h-3 w-3 mr-1" />
                          {match.attendance}
                        </div>
                      </div>
                    </div>
                  </Card.Content>
                </Card>
              ))}
            </div>
          </div>

          {/* Match Details */}
          <div className="lg:col-span-2">
            {selectedMatch ? (
              hasLiveAccess ? (
                <div className="space-y-6">
                  {/* Match Header */}
                  <Card>
                    <Card.Content className="p-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-4 mb-4">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(selectedMatch.status)} ${
                            selectedMatch.status === 'live' ? 'animate-pulse' : ''
                          }`}></div>
                          <span className="text-lg font-medium">
                            {getStatusText(selectedMatch.status, selectedMatch.minute, selectedMatch.kickoff)}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-4 items-center mb-6">
                          <div className="text-right">
                            <h3 className="text-xl font-bold text-text-primary">
                              {selectedMatch.homeTeam}
                            </h3>
                          </div>
                          
                          <div className="text-center">
                            {selectedMatch.status !== 'upcoming' ? (
                              <div className="text-4xl font-bold text-text-primary">
                                {selectedMatch.homeScore} - {selectedMatch.awayScore}
                              </div>
                            ) : (
                              <div className="text-2xl font-medium text-text-secondary">vs</div>
                            )}
                          </div>
                          
                          <div className="text-left">
                            <h3 className="text-xl font-bold text-text-primary">
                              {selectedMatch.awayTeam}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center justify-center text-sm text-text-secondary space-x-6">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {selectedMatch.venue}
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {selectedMatch.attendance}
                          </div>
                        </div>
                      </div>
                    </Card.Content>
                  </Card>

                  {/* Live Updates */}
                  {selectedMatch.status === 'live' && (
                    <Card>
                      <Card.Header>
                        <h3 className="text-lg font-semibold text-text-primary flex items-center">
                          <MessageCircle className="h-5 w-5 mr-2" />
                          Live Commentary
                        </h3>
                      </Card.Header>
                      <Card.Content>
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                          {liveUpdates.map((update) => (
                            <div key={update.id} className="flex space-x-3 p-3 bg-gray-50 rounded-lg">
                              <div className="flex-shrink-0">
                                <span className="inline-flex items-center justify-center w-8 h-8 bg-primary text-white text-xs font-medium rounded-full">
                                  {update.minute}'
                                </span>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="font-medium text-text-primary">{update.player}</span>
                                  <span className="text-xs text-text-secondary">({update.team})</span>
                                  <span className={`px-2 py-1 text-xs rounded-full ${
                                    update.type === 'goal' ? 'bg-green-100 text-green-800' :
                                    update.type === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-blue-100 text-blue-800'
                                  }`}>
                                    {update.type}
                                  </span>
                                </div>
                                <p className="text-sm text-text-secondary">{update.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </Card.Content>
                    </Card>
                  )}
                </div>
              ) : (
                <SubscriptionGate 
                  requiredTier="fan"
                  title="Live Match Access"
                  description="Get real-time match updates, live commentary, and detailed statistics with a Fan subscription."
                />
              )
            ) : (
              <Card>
                <Card.Content className="p-12 text-center">
                  <Clock className="h-16 w-16 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    Select a Match
                  </h3>
                  <p className="text-text-secondary">
                    Choose a match from the list to view live updates and details
                  </p>
                </Card.Content>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LiveMatchesPage