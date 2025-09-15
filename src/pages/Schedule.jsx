import React, { useState } from 'react';

const Schedule = () => {
  const [selectedTime, setSelectedTime] = useState('all');

  const scheduleData = [
    {
      time: '09:00 - 09:30',
      title: 'Registration & Welcome Coffee',
      type: 'break',
      description: 'Check-in, collect your welcome kit, and enjoy coffee with fellow attendees.',
      location: 'Main Lobby',
      icon: '☕',
    },
    {
      time: '09:30 - 10:00',
      title: 'Opening Ceremony',
      type: 'ceremony',
      description: 'Welcome address and introduction to TEDx University 2025.',
      location: 'Main Auditorium',
      speaker: 'Sarah Johnson',
      icon: '🎭',
    },
    {
      time: '10:00 - 10:30',
      title: 'The Future of Artificial Intelligence',
      type: 'talk',
      description: 'Exploring how AI is reshaping our world and what we need to consider.',
      location: 'Main Auditorium',
      speaker: 'Dr. Sarah Chen',
      icon: '🤖',
    },
    {
      time: '10:30 - 11:00',
      title: 'Climate Change Solutions',
      type: 'talk',
      description: 'Pioneering sustainable solutions for climate change through innovation.',
      location: 'Main Auditorium',
      speaker: 'Marcus Rodriguez',
      icon: '🌱',
    },
    {
      time: '11:00 - 11:30',
      title: 'Coffee Break & Networking',
      type: 'break',
      description: 'Connect with speakers and fellow attendees over refreshments.',
      location: 'Networking Area',
      icon: '☕',
    },
    {
      time: '11:30 - 12:00',
      title: 'Empowering Communities',
      type: 'talk',
      description: 'Building sustainable social enterprises that create lasting impact.',
      location: 'Main Auditorium',
      speaker: 'Aisha Patel',
      icon: '🤝',
    },
    {
      time: '12:00 - 12:30',
      title: 'Art in the Digital Age',
      type: 'talk',
      description: 'Exploring the intersection of traditional art and digital technology.',
      location: 'Main Auditorium',
      speaker: 'David Kim',
      icon: '🎨',
    },
    {
      time: '12:30 - 13:30',
      title: 'Lunch & Networking',
      type: 'break',
      description: 'Enjoy lunch while networking with speakers and attendees.',
      location: 'Dining Hall',
      icon: '🍽️',
    },
    {
      time: '13:30 - 14:00',
      title: 'The Human Brain & Consciousness',
      type: 'talk',
      description: 'Researching the mysteries of consciousness and brain function.',
      location: 'Main Auditorium',
      speaker: 'Dr. Emily Watson',
      icon: '🧠',
    },
    {
      time: '14:00 - 14:30',
      title: 'Building the Next Unicorn',
      type: 'talk',
      description: 'Insights on building successful startups in the modern economy.',
      location: 'Main Auditorium',
      speaker: 'James Thompson',
      icon: '🚀',
    },
    {
      time: '14:30 - 15:00',
      title: 'Afternoon Break',
      type: 'break',
      description: 'Refresh and prepare for the afternoon sessions.',
      location: 'Networking Area',
      icon: '☕',
    },
    {
      time: '15:00 - 15:30',
      title: 'Revolutionizing Learning',
      type: 'talk',
      description: 'Transforming education through technology and innovation.',
      location: 'Main Auditorium',
      speaker: 'Maria Garcia',
      icon: '📚',
    },
    {
      time: '15:30 - 16:00',
      title: 'Web3 & The Future of Finance',
      type: 'talk',
      description: 'Building decentralized systems that revolutionize finance.',
      location: 'Main Auditorium',
      speaker: 'Alex Johnson',
      icon: '💎',
    },
    {
      time: '16:00 - 16:30',
      title: 'Panel Discussion: The Future of Innovation',
      type: 'panel',
      description: 'Interactive discussion with all speakers on innovation trends.',
      location: 'Main Auditorium',
      speakers: 'All Speakers',
      icon: '💬',
    },
    {
      time: '16:30 - 17:00',
      title: 'Closing Ceremony',
      type: 'ceremony',
      description: 'Wrap-up and thank you to all participants.',
      location: 'Main Auditorium',
      speaker: 'Sarah Johnson',
      icon: '🎭',
    },
    {
      time: '17:00 - 18:00',
      title: 'Networking & Farewell',
      type: 'break',
      description: 'Final networking opportunity and farewell to TEDx University 2025.',
      location: 'Main Lobby',
      icon: '👋',
    },
  ];

  const timeFilters = [
    { id: 'all', name: 'All Events' },
    { id: 'talk', name: 'Talks' },
    { id: 'break', name: 'Breaks' },
    { id: 'ceremony', name: 'Ceremonies' },
    { id: 'panel', name: 'Panel Discussions' },
  ];

  const filteredSchedule = selectedTime === 'all' 
    ? scheduleData 
    : scheduleData.filter(item => item.type === selectedTime);

  const getTypeColor = (type) => {
    switch (type) {
      case 'talk': return 'bg-primary-100 text-primary-700 border-primary-200';
      case 'break': return 'bg-secondary-100 text-secondary-700 border-secondary-200';
      case 'ceremony': return 'bg-accent-100 text-accent-700 border-accent-200';
      case 'panel': return 'bg-dark-100 text-dark-700 border-dark-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Event Schedule
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            A day filled with inspiring talks, meaningful conversations, and 
            unforgettable experiences. Here's what to expect.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {timeFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedTime(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  selectedTime === filter.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-dark-700 hover:bg-primary-100 hover:text-primary-700'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Timeline */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {filteredSchedule.map((event, index) => (
              <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="card p-6 lg:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                    {/* Time */}
                    <div className="lg:col-span-1">
                      <div className="text-2xl font-bold text-gradient mb-2">{event.time}</div>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getTypeColor(event.type)}`}>
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3">
                      <div className="flex items-start space-x-4">
                        <div className="text-3xl">{event.icon}</div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-dark-800 mb-2">{event.title}</h3>
                          <p className="text-dark-600 mb-3 leading-relaxed">{event.description}</p>
                          
                          <div className="flex flex-wrap items-center gap-4 text-sm text-dark-500">
                            <div className="flex items-center">
                              <span className="mr-2">📍</span>
                              <span>{event.location}</span>
                            </div>
                            {event.speaker && (
                              <div className="flex items-center">
                                <span className="mr-2">🎤</span>
                                <span>{event.speaker}</span>
                              </div>
                            )}
                            {event.speakers && (
                              <div className="flex items-center">
                                <span className="mr-2">👥</span>
                                <span>{event.speakers}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredSchedule.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-dark-800 mb-2">No events found</h3>
              <p className="text-dark-600">Try selecting a different filter to see more events.</p>
            </div>
          )}
        </div>
      </section>

      {/* Event Highlights */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Event Highlights
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Key moments and experiences you won't want to miss during TEDx University 2025.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🎤',
                title: '8 Inspiring Talks',
                description: 'Hear from thought leaders across technology, science, business, and social impact.',
              },
              {
                icon: '🤝',
                title: 'Networking Sessions',
                description: 'Connect with speakers, attendees, and industry professionals during breaks.',
              },
              {
                icon: '💬',
                title: 'Panel Discussion',
                description: 'Interactive Q&A session with all speakers on innovation trends.',
              },
              {
                icon: '🍽️',
                title: 'Lunch Included',
                description: 'Enjoy a delicious lunch while networking with fellow attendees.',
              },
              {
                icon: '📚',
                title: 'Digital Content',
                description: 'Access to recordings and materials after the event.',
              },
              {
                icon: '🎁',
                title: 'Welcome Kit',
                description: 'Exclusive TEDx University swag and materials for all attendees.',
              },
            ].map((highlight, index) => (
              <div key={index} className="card p-6 text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl mb-4">{highlight.icon}</div>
                <h3 className="text-lg font-semibold text-dark-800 mb-2">{highlight.title}</h3>
                <p className="text-dark-600 text-sm">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Experience It Live?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Don't miss out on this incredible lineup of speakers and sessions. 
            Get your tickets now and secure your spot at TEDx University 2025.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Get Your Tickets
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Meet Our Speakers
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Schedule;