import React, { useState } from 'react';

const Tickets = () => {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: 1,
  });

  const ticketTypes = [
    {
      id: 'early-bird',
      name: 'Early Bird',
      price: 49,
      originalPrice: 79,
      description: 'Limited time offer for early registrations',
      features: [
        'Full conference access',
        'Welcome kit',
        'Networking lunch',
        'Digital content access',
        'Certificate of attendance',
      ],
      popular: false,
      available: true,
    },
    {
      id: 'standard',
      name: 'Standard',
      price: 79,
      originalPrice: 79,
      description: 'Complete conference experience',
      features: [
        'Full conference access',
        'Welcome kit',
        'Networking lunch',
        'Digital content access',
        'Certificate of attendance',
        'Exclusive workshop access',
        'Priority seating',
      ],
      popular: true,
      available: true,
    },
    {
      id: 'vip',
      name: 'VIP Experience',
      price: 149,
      originalPrice: 199,
      description: 'Premium experience with exclusive benefits',
      features: [
        'All Standard features',
        'VIP seating area',
        'Meet & greet with speakers',
        'Exclusive networking dinner',
        'Swag bag with premium items',
        'Priority Q&A sessions',
        'Backstage tour',
        'Photo opportunities',
      ],
      popular: false,
      available: true,
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle ticket purchase logic here
    console.log('Ticket purchase:', { selectedTicket, formData });
  };

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Get Your Tickets
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Secure your spot at TEDx University and be part of an extraordinary 
            day of ideas, innovation, and inspiration.
          </p>
        </div>
      </section>

      {/* Ticket Types */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Choose Your Experience
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Select the ticket that best fits your needs and budget. 
              All tickets include full conference access and amazing benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ticketTypes.map((ticket, index) => (
              <div key={ticket.id} className="relative">
                {ticket.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`card p-8 h-full transition-all duration-300 ${
                  selectedTicket?.id === ticket.id 
                    ? 'ring-2 ring-primary-500 transform scale-105' 
                    : 'hover:transform hover:scale-105'
                }`}>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-dark-800 mb-2">{ticket.name}</h3>
                    <p className="text-dark-600 mb-4">{ticket.description}</p>
                    
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-gradient">${ticket.price}</span>
                      {ticket.originalPrice !== ticket.price && (
                        <span className="text-lg text-dark-500 line-through ml-2">
                          ${ticket.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {ticket.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <span className="text-primary-600 mr-3 mt-1">✓</span>
                        <span className="text-dark-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setSelectedTicket(ticket)}
                    className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                      selectedTicket?.id === ticket.id
                        ? 'bg-primary-600 text-white'
                        : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
                    }`}
                    disabled={!ticket.available}
                  >
                    {ticket.available ? 'Select Ticket' : 'Sold Out'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      {selectedTicket && (
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card p-8 lg:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold text-dark-800 mb-4">
                  Complete Your Purchase
                </h2>
                <p className="text-dark-600">
                  You've selected: <span className="font-semibold text-primary-600">{selectedTicket.name}</span>
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-dark-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-dark-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-dark-700 mb-2">
                      Quantity
                    </label>
                    <select
                      id="quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-dark-800 mb-4">Order Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-dark-600">{selectedTicket.name} Ticket</span>
                      <span className="text-dark-800">${selectedTicket.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-dark-600">Quantity</span>
                      <span className="text-dark-800">{formData.quantity}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-2 mt-2">
                      <div className="flex justify-between font-semibold">
                        <span className="text-dark-800">Total</span>
                        <span className="text-primary-600">${selectedTicket.price * formData.quantity}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                  >
                    Proceed to Payment
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTicket(null)}
                    className="btn-secondary flex-1"
                  >
                    Change Selection
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Event Details */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-dark-800 mb-6">
                Event Details
              </h2>
              <div className="space-y-4 text-lg text-dark-600">
                <div className="flex items-center">
                  <span className="text-2xl mr-4">📅</span>
                  <div>
                    <p className="font-semibold">Date & Time</p>
                    <p>October 27, 2025 • 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-4">📍</span>
                  <div>
                    <p className="font-semibold">Venue</p>
                    <p>University Conference Center, Main Campus</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-4">🎫</span>
                  <div>
                    <p className="font-semibold">Capacity</p>
                    <p>Limited to 700 attendees</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="text-2xl mr-4">🍽️</span>
                  <div>
                    <p className="font-semibold">Refreshments</p>
                    <p>Lunch and coffee breaks included</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-2xl flex items-center justify-center">
                <div className="text-6xl">🎫</div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-500 rounded-full flex items-center justify-center text-2xl">
                ✨
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tickets;