import React, { useState } from 'react'
import { Video, FileText, Camera, Clock, Eye, Lock } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import SubscriptionGate from '../components/ui/SubscriptionGate'

const ContentPage = () => {
  const { subscriptionTier } = useUser()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedContent, setSelectedContent] = useState(null)

  const categories = [
    { id: 'all', name: 'All Content', icon: FileText },
    { id: 'videos', name: 'Videos', icon: Video },
    { id: 'interviews', name: 'Interviews', icon: Camera },
    { id: 'training', name: 'Training', icon: Clock }
  ]

  // Mock content data
  const content = [
    {
      id: 1,
      title: 'Behind the Scenes: Training Session',
      type: 'video',
      category: 'training',
      isExclusive: true,
      thumbnail: '/api/placeholder/300/200',
      duration: '12:34',
      views: '2.4K',
      publishedAt: '2 days ago',
      description: 'Get an exclusive look at our players preparing for the upcoming match.',
      requiredTier: 'fan'
    },
    {
      id: 2,
      title: 'Player Interview: Captain Speaks',
      type: 'interview',
      category: 'interviews',
      isExclusive: true,
      thumbnail: '/api/placeholder/300/200',
      duration: '8:45',
      views: '5.1K',
      publishedAt: '1 week ago',
      description: 'Our captain shares insights about the team strategy and upcoming challenges.',
      requiredTier: 'fan'
    },
    {
      id: 3,
      title: 'Match Highlights: Last Game',
      type: 'video',
      category: 'videos',
      isExclusive: false,
      thumbnail: '/api/placeholder/300/200',
      duration: '5:20',
      views: '12K',
      publishedAt: '3 days ago',
      description: 'Best moments from our recent victory against City FC.',
      requiredTier: 'free'
    },
    {
      id: 4,
      title: 'Club History: 50 Years Legacy',
      type: 'documentary',
      category: 'videos',
      isExclusive: true,
      thumbnail: '/api/placeholder/300/200',
      duration: '25:10',
      views: '1.8K',
      publishedAt: '1 month ago',
      description: 'A comprehensive look at our club\'s rich history and greatest moments.',
      requiredTier: 'fan'
    },
    {
      id: 5,
      title: 'Tactical Analysis: Formation Deep Dive',
      type: 'analysis',
      category: 'training',
      isExclusive: true,
      thumbnail: '/api/placeholder/300/200',
      duration: '15:30',
      views: '980',
      publishedAt: '5 days ago',
      description: 'Technical breakdown of our new formation and tactical approach.',
      requiredTier: 'sponsor'
    }
  ]

  const filteredContent = content.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  )

  const hasAccess = (requiredTier) => {
    const tierHierarchy = { free: 0, fan: 1, sponsor: 2 }
    return tierHierarchy[subscriptionTier] >= tierHierarchy[requiredTier]
  }

  const getContentIcon = (type) => {
    switch (type) {
      case 'video': return Video
      case 'interview': return Camera
      case 'documentary': return FileText
      case 'analysis': return Clock
      default: return FileText
    }
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Exclusive Content</h1>
          <p className="text-text-secondary">
            Access behind-the-scenes content, player interviews, and exclusive club stories
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'primary' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
              >
                <category.icon className="h-4 w-4" />
                <span>{category.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContent.map((item) => {
            const ContentIcon = getContentIcon(item.type)
            const userHasAccess = hasAccess(item.requiredTier)

            return (
              <Card 
                key={item.id} 
                variant="withImage" 
                className="cursor-pointer hover:shadow-modal transition-shadow"
                onClick={() => setSelectedContent(item)}
              >
                <div className="relative">
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <ContentIcon className="h-12 w-12 text-gray-400" />
                  </div>
                  
                  {/* Overlay indicators */}
                  <div className="absolute top-2 left-2 flex space-x-2">
                    {item.isExclusive && (
                      <span className="inline-flex items-center px-2 py-1 bg-primary text-white text-xs font-medium rounded">
                        <Lock className="h-3 w-3 mr-1" />
                        Exclusive
                      </span>
                    )}
                  </div>
                  
                  <div className="absolute bottom-2 right-2">
                    <span className="bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                      {item.duration}
                    </span>
                  </div>

                  {!userHasAccess && item.isExclusive && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <Lock className="h-8 w-8 text-white" />
                    </div>
                  )}
                </div>

                <Card.Content className="p-4">
                  <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-text-secondary mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {item.views}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {item.publishedAt}
                      </div>
                    </div>
                    
                    {!userHasAccess && item.isExclusive && (
                      <span className="text-primary font-medium">
                        {item.requiredTier === 'fan' ? 'Fan' : 'Sponsor'} Required
                      </span>
                    )}
                  </div>
                </Card.Content>
              </Card>
            )
          })}
        </div>

        {/* Content Modal */}
        {selectedContent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {hasAccess(selectedContent.requiredTier) ? (
                <div>
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <Video className="h-16 w-16 text-gray-400" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button variant="primary" size="lg" className="rounded-full">
                        <Video className="h-6 w-6" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h2 className="text-2xl font-bold text-text-primary mb-2">
                          {selectedContent.title}
                        </h2>
                        <div className="flex items-center space-x-4 text-sm text-text-secondary">
                          <span>{selectedContent.views} views</span>
                          <span>{selectedContent.publishedAt}</span>
                          <span>{selectedContent.duration}</span>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        onClick={() => setSelectedContent(null)}
                        className="text-text-secondary"
                      >
                        ✕
                      </Button>
                    </div>
                    
                    <p className="text-text-secondary leading-relaxed">
                      {selectedContent.description}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-6">
                  <div className="flex justify-end mb-4">
                    <Button 
                      variant="ghost" 
                      onClick={() => setSelectedContent(null)}
                      className="text-text-secondary"
                    >
                      ✕
                    </Button>
                  </div>
                  <SubscriptionGate 
                    requiredTier={selectedContent.requiredTier}
                    title={selectedContent.title}
                    description="This exclusive content requires a subscription to access."
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContentPage