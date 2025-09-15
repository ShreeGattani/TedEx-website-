import React from 'react';

const Sponsors = () => {
  const currentSponsors = [
    {
      name: 'TechCorp Labs',
      tier: 'Platinum',
      logo: '🏢',
      description: 'Leading technology company supporting innovation and education.',
      website: 'https://techcorp.com',
      category: 'Technology',
    },
    {
      name: 'Green Earth Institute',
      tier: 'Gold',
      logo: '🌱',
      description: 'Environmental research and sustainability solutions.',
      website: 'https://greenearth.org',
      category: 'Environment',
    },
    {
      name: 'Innovation Capital',
      tier: 'Silver',
      logo: '💼',
      description: 'Venture capital firm investing in the future.',
      website: 'https://innovationcapital.com',
      category: 'Finance',
    },
    {
      name: 'Digital Arts Collective',
      tier: 'Bronze',
      logo: '🎨',
      description: 'Creative agency pushing the boundaries of digital art.',
      website: 'https://digitalarts.org',
      category: 'Creative',
    },
  ];

  const pastSponsors = [
    { name: 'FutureTech', logo: '🚀', year: '2024' },
    { name: 'EcoSolutions', logo: '🌿', year: '2024' },
    { name: 'CreativeMinds', logo: '💡', year: '2023' },
    { name: 'InnovateLab', logo: '🔬', year: '2023' },
    { name: 'StartupHub', logo: '🏢', year: '2023' },
    { name: 'DesignStudio', logo: '🎨', year: '2022' },
    { name: 'TechVentures', logo: '💻', year: '2022' },
    { name: 'GreenFuture', logo: '🌍', year: '2022' },
  ];

  const sponsorshipTiers = [
    {
      name: 'Platinum',
      amount: '$10,000+',
      benefits: [
        'Premium logo placement on all materials',
        'Speaking opportunity at the event',
        'VIP seating for 10 attendees',
        'Exclusive networking dinner',
        'Branded content integration',
        'Social media promotion',
        'Backstage access',
        'Post-event recognition',
      ],
      color: 'primary',
    },
    {
      name: 'Gold',
      amount: '$5,000+',
      benefits: [
        'Prominent logo placement',
        'VIP seating for 5 attendees',
        'Networking dinner access',
        'Branded content integration',
        'Social media promotion',
        'Post-event recognition',
      ],
      color: 'secondary',
    },
    {
      name: 'Silver',
      amount: '$2,500+',
      benefits: [
        'Logo placement on materials',
        'VIP seating for 2 attendees',
        'Networking access',
        'Social media mention',
        'Post-event recognition',
      ],
      color: 'accent',
    },
    {
      name: 'Bronze',
      amount: '$1,000+',
      benefits: [
        'Logo on website and materials',
        'General seating for 2 attendees',
        'Networking access',
        'Post-event recognition',
      ],
      color: 'dark',
    },
  ];

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Our Sponsors
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            We're grateful for the support of our sponsors who make TEDx University 
            possible. Their commitment to spreading ideas worth spreading helps us 
            create an extraordinary experience.
          </p>
        </div>
      </section>

      {/* Current Sponsors */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              2025 Sponsors
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Meet the organizations supporting TEDx University 2025 and helping 
              us bring inspiring ideas to our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentSponsors.map((sponsor, index) => (
              <div key={index} className="card p-6 text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-6xl mb-4">{sponsor.logo}</div>
                <h3 className="text-xl font-semibold text-dark-800 mb-2">{sponsor.name}</h3>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${
                  sponsor.tier === 'Platinum' ? 'bg-primary-100 text-primary-700' :
                  sponsor.tier === 'Gold' ? 'bg-secondary-100 text-secondary-700' :
                  sponsor.tier === 'Silver' ? 'bg-accent-100 text-accent-700' :
                  'bg-dark-100 text-dark-700'
                }`}>
                  {sponsor.tier} Sponsor
                </div>
                <p className="text-dark-600 text-sm mb-4 leading-relaxed">{sponsor.description}</p>
                <div className="text-xs text-dark-500">
                  <p className="font-medium">{sponsor.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Become a Sponsor
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Join our community of sponsors and help us create an extraordinary 
              TEDx experience. Choose the sponsorship tier that best fits your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sponsorshipTiers.map((tier, index) => (
              <div key={index} className="card p-6 h-full">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-dark-800 mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold text-gradient mb-4">{tier.amount}</div>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {tier.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-start">
                      <span className="text-primary-600 mr-3 mt-1">✓</span>
                      <span className="text-dark-600 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <button className="btn-primary w-full">
                  Become {tier.name} Sponsor
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Sponsors */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Past Sponsors
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              We're grateful to all our previous sponsors who have supported 
              TEDx University over the years.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {pastSponsors.map((sponsor, index) => (
              <div key={index} className="card p-4 text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-3xl mb-2">{sponsor.logo}</div>
                <h3 className="text-sm font-semibold text-dark-800 mb-1">{sponsor.name}</h3>
                <p className="text-xs text-dark-500">{sponsor.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-dark-800 mb-6">
                Why Sponsor TEDx University?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🎯</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Target Audience</h3>
                    <p className="text-dark-600">Connect with 700+ engaged students, professionals, and thought leaders.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">📢</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Brand Visibility</h3>
                    <p className="text-dark-600">Showcase your brand to a diverse, educated, and influential audience.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🤝</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Networking</h3>
                    <p className="text-dark-600">Build relationships with speakers, attendees, and industry leaders.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">🌟</div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 mb-2">Social Impact</h3>
                    <p className="text-dark-600">Support the spread of ideas worth spreading and positive change.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-2xl flex items-center justify-center">
                <div className="text-6xl">🤝</div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-500 rounded-full flex items-center justify-center text-2xl">
                ✨
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Join Our Sponsors?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Become part of our community of sponsors and help us create an 
            extraordinary TEDx experience. Contact us to learn more about 
            sponsorship opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Contact Us
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Download Sponsorship Kit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sponsors;