import React, { useState } from 'react';

const Speakers = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Speakers' },
    { id: 'technology', name: 'Technology' },
    { id: 'science', name: 'Science' },
    { id: 'business', name: 'Business' },
    { id: 'arts', name: 'Arts & Culture' },
    { id: 'social', name: 'Social Impact' },
  ];

  const speakers = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      title: 'AI Researcher & Innovator',
      category: 'technology',
      image: '👩‍💻',
      topic: 'The Future of Artificial Intelligence',
      description: 'Leading researcher in machine learning and AI ethics, working to ensure technology serves humanity.',
      company: 'TechCorp Labs',
      social: '@sarahchen_ai',
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      title: 'Environmental Scientist',
      category: 'science',
      image: '👨‍🔬',
      topic: 'Climate Change Solutions',
      description: 'Pioneering sustainable solutions for climate change through innovative scientific approaches.',
      company: 'Green Earth Institute',
      social: '@marcus_eco',
    },
    {
      id: 3,
      name: 'Aisha Patel',
      title: 'Social Entrepreneur',
      category: 'social',
      image: '👩‍💼',
      topic: 'Empowering Communities',
      description: 'Building sustainable social enterprises that create lasting positive impact in underserved communities.',
      company: 'Impact Ventures',
      social: '@aisha_impact',
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'Creative Director',
      category: 'arts',
      image: '👨‍🎨',
      topic: 'Art in the Digital Age',
      description: 'Exploring the intersection of traditional art forms and cutting-edge digital technologies.',
      company: 'Digital Arts Collective',
      social: '@davidkim_art',
    },
    {
      id: 5,
      name: 'Dr. Emily Watson',
      title: 'Neuroscientist',
      category: 'science',
      image: '👩‍⚕️',
      topic: 'The Human Brain & Consciousness',
      description: 'Researching the mysteries of consciousness and how our brains shape our reality.',
      company: 'Brain Research Institute',
      social: '@emily_brain',
    },
    {
      id: 6,
      name: 'James Thompson',
      title: 'Startup Founder',
      category: 'business',
      image: '👨‍💼',
      topic: 'Building the Next Unicorn',
      description: 'Serial entrepreneur sharing insights on building successful startups in the modern economy.',
      company: 'Innovation Capital',
      social: '@james_startup',
    },
    {
      id: 7,
      name: 'Maria Garcia',
      title: 'Education Innovator',
      category: 'social',
      image: '👩‍🏫',
      topic: 'Revolutionizing Learning',
      description: 'Transforming education through technology and innovative teaching methodologies.',
      company: 'EduTech Solutions',
      social: '@maria_edu',
    },
    {
      id: 8,
      name: 'Alex Johnson',
      title: 'Blockchain Developer',
      category: 'technology',
      image: '👨‍💻',
      topic: 'Web3 & The Future of Finance',
      description: 'Building decentralized systems that could revolutionize how we think about money and value.',
      company: 'Crypto Innovations',
      social: '@alex_web3',
    },
  ];

  const filteredSpeakers = selectedCategory === 'all' 
    ? speakers 
    : speakers.filter(speaker => speaker.category === selectedCategory);

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Our Speakers
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Meet the inspiring thought leaders, innovators, and changemakers 
            who will share their ideas worth spreading.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-dark-700 hover:bg-primary-100 hover:text-primary-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers Grid */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredSpeakers.map((speaker, index) => (
              <div key={speaker.id} className="card p-6 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{speaker.image}</div>
                  <h3 className="text-xl font-semibold text-dark-800 mb-2">{speaker.name}</h3>
                  <p className="text-primary-600 font-medium mb-1">{speaker.title}</p>
                  <p className="text-dark-500 text-sm mb-4">{speaker.company}</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-dark-800 mb-2">Topic:</h4>
                    <p className="text-dark-600 text-sm">{speaker.topic}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-dark-800 mb-2">About:</h4>
                    <p className="text-dark-600 text-sm leading-relaxed">{speaker.description}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-primary-600 text-sm font-medium">{speaker.social}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredSpeakers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-dark-800 mb-2">No speakers found</h3>
              <p className="text-dark-600">Try selecting a different category to see more speakers.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Inspired by Our Speakers?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Don't miss the opportunity to hear these incredible speakers live. 
            Get your tickets now and be part of this transformative experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Get Your Tickets
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              View Schedule
            </button>
          </div>
        </div>
      </section>

      {/* Speaker Spotlight */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Featured Speaker
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Meet our keynote speaker who will open the conference with an inspiring talk.
            </p>
          </div>

          <div className="card p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <div className="text-8xl mb-6">👩‍💻</div>
                <h3 className="text-2xl lg:text-3xl font-bold text-dark-800 mb-4">Dr. Sarah Chen</h3>
                <p className="text-primary-600 font-medium text-lg mb-6">AI Researcher & Innovator</p>
                <p className="text-dark-600 leading-relaxed mb-6">
                  Dr. Sarah Chen is a leading researcher in artificial intelligence and machine learning. 
                  Her work focuses on developing AI systems that are not only powerful but also ethical 
                  and beneficial to humanity. She has published over 50 research papers and holds 
                  multiple patents in AI technology.
                </p>
                <div className="space-y-2 text-sm text-dark-600">
                  <p><span className="font-semibold">Topic:</span> The Future of Artificial Intelligence</p>
                  <p><span className="font-semibold">Time:</span> 9:00 AM - Opening Keynote</p>
                  <p><span className="font-semibold">Company:</span> TechCorp Labs</p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 text-center">
                <h4 className="text-xl font-semibold text-dark-800 mb-4">Keynote Preview</h4>
                <p className="text-dark-600 leading-relaxed mb-6">
                  "In this talk, I'll explore how artificial intelligence is reshaping our world 
                  and what we need to consider to ensure it serves humanity's best interests. 
                  From healthcare to education, AI has the potential to solve some of our 
                  biggest challenges, but only if we build it responsibly."
                </p>
                <div className="text-4xl">🤖</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Speakers;