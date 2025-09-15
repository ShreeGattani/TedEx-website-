import React from 'react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Event Director',
      image: '👩‍💼',
      description: 'Leading the vision and execution of TEDx University events with over 5 years of experience in event management.',
      department: 'Leadership',
      email: 'sarah@tedxuniversity.com',
      linkedin: 'sarah-johnson-tedx',
    },
    {
      name: 'Michael Chen',
      role: 'Speaker Curation Lead',
      image: '👨‍🎤',
      description: 'Curating inspiring speakers and thought-provoking content that aligns with TEDx values and mission.',
      department: 'Content',
      email: 'michael@tedxuniversity.com',
      linkedin: 'michael-chen-tedx',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Logistics Manager',
      image: '👩‍🔧',
      description: 'Ensuring seamless event operations and creating an exceptional attendee experience.',
      department: 'Operations',
      email: 'emma@tedxuniversity.com',
      linkedin: 'emma-rodriguez-tedx',
    },
    {
      name: 'David Kim',
      role: 'Marketing Lead',
      image: '👨‍💻',
      description: 'Spreading the word and building our community through strategic marketing and social media.',
      department: 'Marketing',
      email: 'david@tedxuniversity.com',
      linkedin: 'david-kim-tedx',
    },
    {
      name: 'Aisha Patel',
      role: 'Sponsorship Coordinator',
      image: '👩‍💼',
      description: 'Building partnerships with sponsors and ensuring sustainable funding for our events.',
      department: 'Partnerships',
      email: 'aisha@tedxuniversity.com',
      linkedin: 'aisha-patel-tedx',
    },
    {
      name: 'James Thompson',
      role: 'Technical Director',
      image: '👨‍🔧',
      description: 'Managing all technical aspects including audio, video, and live streaming for seamless event delivery.',
      department: 'Technology',
      email: 'james@tedxuniversity.com',
      linkedin: 'james-thompson-tedx',
    },
    {
      name: 'Maria Garcia',
      role: 'Volunteer Coordinator',
      image: '👩‍🏫',
      description: 'Recruiting and managing our amazing team of volunteers who make everything possible.',
      department: 'Operations',
      email: 'maria@tedxuniversity.com',
      linkedin: 'maria-garcia-tedx',
    },
    {
      name: 'Alex Johnson',
      role: 'Design Lead',
      image: '👨‍🎨',
      description: 'Creating beautiful visuals and branding that capture the spirit of TEDx University.',
      department: 'Creative',
      email: 'alex@tedxuniversity.com',
      linkedin: 'alex-johnson-tedx',
    },
  ];

  const departments = [
    {
      name: 'Leadership',
      icon: '👑',
      description: 'Strategic direction and overall event management',
      color: 'primary',
    },
    {
      name: 'Content',
      icon: '📝',
      description: 'Speaker curation and content development',
      color: 'secondary',
    },
    {
      name: 'Operations',
      icon: '⚙️',
      description: 'Logistics, venue, and event execution',
      color: 'accent',
    },
    {
      name: 'Marketing',
      icon: '📢',
      description: 'Promotion, social media, and community building',
      color: 'primary',
    },
    {
      name: 'Partnerships',
      icon: '🤝',
      description: 'Sponsor relations and strategic partnerships',
      color: 'secondary',
    },
    {
      name: 'Technology',
      icon: '💻',
      description: 'Technical infrastructure and digital solutions',
      color: 'accent',
    },
    {
      name: 'Creative',
      icon: '🎨',
      description: 'Design, branding, and visual identity',
      color: 'primary',
    },
  ];

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Meet Our Team
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            The passionate individuals who make TEDx University possible. 
            Each team member brings unique skills and dedication to create 
            an extraordinary experience.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Core Team
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Our dedicated team of professionals working together to bring 
              TEDx University to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card p-6 text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-dark-800 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-dark-600 text-sm mb-4 leading-relaxed">{member.description}</p>
                
                <div className="space-y-2 text-sm">
                  <p className="text-dark-500">
                    <span className="font-medium">Department:</span> {member.department}
                  </p>
                  <p className="text-primary-600 font-medium">{member.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Our Departments
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Organized into specialized departments to ensure every aspect 
              of TEDx University is executed flawlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <div key={index} className="card p-6 text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl mb-4">{dept.icon}</div>
                <h3 className="text-xl font-semibold text-dark-800 mb-3">{dept.name}</h3>
                <p className="text-dark-600 leading-relaxed">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-dark-800 mb-6">
                Our Values
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">💡</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Innovation</h3>
                    <p className="text-dark-600">We constantly seek new ways to improve and innovate in everything we do.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🤝</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Collaboration</h3>
                    <p className="text-dark-600">We believe in the power of teamwork and diverse perspectives.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🎯</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Excellence</h3>
                    <p className="text-dark-600">We strive for excellence in every detail and interaction.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🌟</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Passion</h3>
                    <p className="text-dark-600">We're passionate about spreading ideas and inspiring change.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-2xl flex items-center justify-center">
                <div className="text-6xl">👥</div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-500 rounded-full flex items-center justify-center text-2xl">
                ✨
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Join Our Team
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Interested in being part of the TEDx University team? We're always 
            looking for passionate individuals who share our vision of spreading 
            ideas worth spreading.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Apply to Join
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Team Impact
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              The numbers that reflect our team's dedication and success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Team Members', icon: '👥' },
              { number: '7', label: 'Departments', icon: '🏢' },
              { number: '1000+', label: 'Hours Worked', icon: '⏰' },
              { number: '100%', label: 'Dedication', icon: '❤️' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl lg:text-4xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-dark-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;