import React, { useState } from 'react'
import { Calendar, Clock, MapPin, Users, Star, CreditCard } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { usePaymentContext } from '../hooks/usePaymentContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

const YouthProgramsPage = () => {
  const { isLoggedIn } = useUser()
  const { createSession } = usePaymentContext()
  const [selectedProgram, setSelectedProgram] = useState(null)
  const [bookingForm, setBookingForm] = useState({
    childName: '',
    childAge: '',
    parentName: '',
    parentEmail: '',
    parentPhone: ''
  })
  const [isBooking, setIsBooking] = useState(false)

  // Mock youth programs data
  const programs = [
    {
      id: 1,
      name: 'Youth Training Camp',
      description: 'Intensive 3-day training camp for aspiring young players',
      ageGroup: '8-12 years',
      duration: '3 days',
      price: 75,
      maxParticipants: 20,
      currentParticipants: 15,
      schedule: [
        { date: '2024-02-15', time: '09:00-12:00' },
        { date: '2024-02-16', time: '09:00-12:00' },
        { date: '2024-02-17', time: '09:00-12:00' }
      ],
      venue: 'Main Training Ground',
      includes: ['Professional coaching', 'Training kit', 'Lunch provided', 'Certificate'],
      level: 'Beginner to Intermediate'
    },
    {
      id: 2,
      name: 'Elite Skills Development',
      description: 'Advanced technical skills training for experienced young players',
      ageGroup: '13-16 years',
      duration: '5 days',
      price: 150,
      maxParticipants: 15,
      currentParticipants: 8,
      schedule: [
        { date: '2024-02-20', time: '14:00-17:00' },
        { date: '2024-02-21', time: '14:00-17:00' },
        { date: '2024-02-22', time: '14:00-17:00' },
        { date: '2024-02-23', time: '14:00-17:00' },
        { date: '2024-02-24', time: '14:00-17:00' }
      ],
      venue: 'Elite Training Center',
      includes: ['1-on-1 coaching', 'Performance analysis', 'Training kit', 'Match opportunities'],
      level: 'Intermediate to Advanced'
    },
    {
      id: 3,
      name: 'Goalkeeper Specialty Camp',
      description: 'Specialized training focused on goalkeeper techniques and skills',
      ageGroup: '10-16 years',
      duration: '2 days',
      price: 50,
      maxParticipants: 10,
      currentParticipants: 7,
      schedule: [
        { date: '2024-02-25', time: '10:00-13:00' },
        { date: '2024-02-26', time: '10:00-13:00' }
      ],
      venue: 'Goalkeeper Training Zone',
      includes: ['Specialist coaching', 'Goalkeeper equipment', 'Video analysis', 'Training manual'],
      level: 'All levels'
    }
  ]

  const handleBooking = async (e) => {
    e.preventDefault()
    if (!isLoggedIn) {
      alert('Please login to book a program')
      return
    }

    try {
      setIsBooking(true)
      // Process payment
      await createSession(`$${selectedProgram.price}.00`)
      
      // Simulate booking confirmation
      alert(`Successfully booked ${selectedProgram.name} for ${bookingForm.childName}!`)
      setSelectedProgram(null)
      setBookingForm({
        childName: '',
        childAge: '',
        parentName: '',
        parentEmail: '',
        parentPhone: ''
      })
    } catch (error) {
      console.error('Booking failed:', error)
      alert('Booking failed. Please try again.')
    } finally {
      setIsBooking(false)
    }
  }

  const getAvailabilityColor = (current, max) => {
    const ratio = current / max
    if (ratio < 0.5) return 'text-green-600'
    if (ratio < 0.8) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Youth Programs</h1>
          <p className="text-text-secondary">
            Develop your child's football skills with our professional training programs
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {programs.map((program) => {
            const spotsLeft = program.maxParticipants - program.currentParticipants
            
            return (
              <Card key={program.id} className="hover:shadow-modal transition-shadow">
                <Card.Header>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-text-primary">
                      {program.name}
                    </h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">${program.price}</div>
                      <div className="text-xs text-text-secondary">{program.duration}</div>
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm">{program.description}</p>
                </Card.Header>

                <Card.Content>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-text-secondary">
                      <Users className="h-4 w-4 mr-2" />
                      <span>{program.ageGroup}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-text-secondary">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{program.venue}</span>
                    </div>
                    
                    <div className="flex items-center text-sm text-text-secondary">
                      <Star className="h-4 w-4 mr-2" />
                      <span>{program.level}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-text-secondary">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>Availability</span>
                      </div>
                      <span className={`text-sm font-medium ${getAvailabilityColor(program.currentParticipants, program.maxParticipants)}`}>
                        {spotsLeft} spots left
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-text-primary mb-2">Includes:</h4>
                    <ul className="text-xs text-text-secondary space-y-1">
                      {program.includes.slice(0, 3).map((item, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-1 h-1 bg-accent rounded-full mr-2"></div>
                          {item}
                        </li>
                      ))}
                      {program.includes.length > 3 && (
                        <li className="text-primary">+{program.includes.length - 3} more</li>
                      )}
                    </ul>
                  </div>

                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => setSelectedProgram(program)}
                    disabled={spotsLeft === 0}
                  >
                    {spotsLeft === 0 ? 'Fully Booked' : 'Book Now'}
                  </Button>
                </Card.Content>
              </Card>
            )
          })}
        </div>

        {/* Booking Modal */}
        {selectedProgram && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-text-primary mb-2">
                      Book {selectedProgram.name}
                    </h2>
                    <div className="text-3xl font-bold text-primary mb-1">
                      ${selectedProgram.price}
                    </div>
                    <p className="text-text-secondary">{selectedProgram.description}</p>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedProgram(null)}
                    className="text-text-secondary"
                  >
                    ✕
                  </Button>
                </div>

                {/* Program Details */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-text-primary mb-3">Program Schedule</h3>
                  <div className="space-y-2">
                    {selectedProgram.schedule.map((session, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-text-primary">{session.date}</span>
                        <span className="text-text-secondary">{session.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Booking Form */}
                <form onSubmit={handleBooking} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Child's Name *
                      </label>
                      <Input
                        type="text"
                        required
                        value={bookingForm.childName}
                        onChange={(e) => setBookingForm({ ...bookingForm, childName: e.target.value })}
                        placeholder="Enter child's full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Child's Age *
                      </label>
                      <Input
                        type="number"
                        required
                        min="5"
                        max="18"
                        value={bookingForm.childAge}
                        onChange={(e) => setBookingForm({ ...bookingForm, childAge: e.target.value })}
                        placeholder="Age"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">
                      Parent/Guardian Name *
                    </label>
                    <Input
                      type="text"
                      required
                      value={bookingForm.parentName}
                      onChange={(e) => setBookingForm({ ...bookingForm, parentName: e.target.value })}
                      placeholder="Enter parent/guardian name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        required
                        value={bookingForm.parentEmail}
                        onChange={(e) => setBookingForm({ ...bookingForm, parentEmail: e.target.value })}
                        placeholder="parent@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        required
                        value={bookingForm.parentPhone}
                        onChange={(e) => setBookingForm({ ...bookingForm, parentPhone: e.target.value })}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-sm text-text-secondary">
                      Payment will be processed securely
                    </div>
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isBooking || !isLoggedIn}
                      className="flex items-center"
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      {isBooking ? 'Processing...' : `Pay $${selectedProgram.price}`}
                    </Button>
                  </div>
                </form>

                {!isLoggedIn && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      Please login to your account to book this program.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default YouthProgramsPage