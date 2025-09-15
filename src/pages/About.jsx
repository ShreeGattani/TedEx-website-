import React from 'react';

const About = () => {
  const values = [
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We believe in the power of innovative thinking and creative solutions.',
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'Building bridges between diverse perspectives and fostering meaningful connections.',
    },
    {
      icon: '🎯',
      title: 'Impact',
      description: 'Creating lasting positive change through the exchange of ideas.',
    },
    {
      icon: '🌟',
      title: 'Excellence',
      description: 'Striving for the highest quality in everything we do.',
    },
  ];

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Event Director',
      image: '👩‍💼',
      description: 'Leading the vision and execution of TEDx University events.',
    },
    {
      name: 'Michael Chen',
      role: 'Speaker Curation',
      image: '👨‍🎤',
      description: 'Curating inspiring speakers and thought-provoking content.',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Logistics Manager',
      image: '👩‍🔧',
      description: 'Ensuring seamless event operations and attendee experience.',
    },
    {
      name: 'David Kim',
      role: 'Marketing Lead',
      image: '👨‍💻',
      description: 'Spreading the word and building our community.',
    },
  ];

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            About TEDx University
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Empowering minds through the exchange of ideas worth spreading
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-dark-800 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-dark-600 mb-6 leading-relaxed">
                TEDx is a club that enables the exchange of valuable ideas. Our events - 
                Qissa, Come Connect, and our flagship TEDx University Conference, unite 
                people to share knowledge and inspire curiosity.
              </p>
              <p className="text-lg text-dark-600 mb-6 leading-relaxed">
                In our club more than 50 talented students bring these events to life. 
                From organizing logistics to curating speakers, our teams collaborate to 
                create an impactful experience.
              </p>
              <p className="text-lg text-dark-600 leading-relaxed">
                The TEDx University Conference consists of a lineup of speakers from diverse 
                backgrounds. The conference provides a safe environment for sharing of new 
                ideas that spark meaningful conversations and broaden perspectives.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-2xl flex items-center justify-center">
                <div className="text-8xl">🎭</div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-500 rounded-full flex items-center justify-center text-3xl">
                ✨
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Our Values
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              The principles that guide everything we do and every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-8 text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-dark-800 mb-4">{value.title}</h3>
                <p className="text-dark-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Meet Our Team
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              The passionate individuals who make TEDx University possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card p-6 text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-dark-800 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                <p className="text-dark-600 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Our Journey
          </h2>
          <div className="space-y-6 text-lg text-white/90 leading-relaxed">
            <p>
              Join us on a journey to ignite minds and make a positive impact on our 
              community and beyond. Through carefully curated events and meaningful 
              conversations, we create spaces where ideas flourish and connections thrive.
            </p>
            <p>
              From our humble beginnings to becoming a cornerstone of intellectual 
              discourse on campus, TEDx University continues to evolve and inspire. 
              Each event is a testament to the power of shared knowledge and the 
              transformative potential of ideas worth spreading.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-secondary-200 to-accent-200 rounded-2xl flex items-center justify-center">
                <div className="text-6xl">📈</div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-primary-500 rounded-full flex items-center justify-center text-2xl">
                🎯
              </div>
            </div>
            <div className="animate-slide-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-dark-800 mb-6">
                Our Impact
              </h2>
              <div className="space-y-4 text-lg text-dark-600">
                <p>
                  <span className="font-semibold text-primary-600">700+ Attendees:</span> 
                  Creating a community of engaged learners and thinkers.
                </p>
                <p>
                  <span className="font-semibold text-primary-600">60+ Speakers:</span> 
                  Bringing diverse perspectives and groundbreaking ideas to our stage.
                </p>
                <p>
                  <span className="font-semibold text-primary-600">15+ Performances:</span> 
                  Showcasing artistic expression and creative innovation.
                </p>
                <p>
                  <span className="font-semibold text-primary-600">24 Hours:</span> 
                  Of continuous inspiration, learning, and connection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;