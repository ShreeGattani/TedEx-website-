import React, { useState } from 'react';

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    {
      question: 'What is TEDx University?',
      answer: 'TEDx University is a local, self-organized event that brings people together to share a TED-like experience. Our event is called TEDx University, where x = independently organized TED event. At TEDx University, TED Talks video and live speakers combine to spark deep discussion and connection in a small group.',
      category: 'General',
    },
    {
      question: 'When and where is the event?',
      answer: 'TEDx University 2025 will be held on October 27, 2025, from 9:00 AM to 6:00 PM at the University Conference Center on Main Campus. The venue is easily accessible and provides excellent facilities for our speakers and attendees.',
      category: 'Event Details',
    },
    {
      question: 'How can I get tickets?',
      answer: 'Tickets are available on our Tickets page. We offer Early Bird ($49), Standard ($79), and VIP ($149) packages to suit different needs and budgets. Early Bird tickets are limited and available until September 30, 2025.',
      category: 'Tickets',
    },
    {
      question: 'What is included with my ticket?',
      answer: 'All tickets include full conference access, welcome kit, networking lunch, digital content access, and certificate of attendance. Standard and VIP tickets include additional benefits like exclusive workshop access, priority seating, and more.',
      category: 'Tickets',
    },
    {
      question: 'Can I volunteer at the event?',
      answer: 'Yes! We\'re always looking for passionate volunteers. Please contact our logistics team at emma@tedxuniversity.com for more information about volunteer opportunities. Volunteers receive free admission and exclusive benefits.',
      category: 'Participation',
    },
    {
      question: 'Will the talks be recorded?',
      answer: 'Yes, all talks will be recorded and made available to attendees after the event. VIP ticket holders get early access to the recordings. The recordings will also be shared on our website and social media channels.',
      category: 'Content',
    },
    {
      question: 'What should I bring to the event?',
      answer: 'Just bring yourself and an open mind! We\'ll provide all necessary materials including a welcome kit with notebook and pen. You may want to bring a water bottle and comfortable clothing. Photography is encouraged.',
      category: 'Event Details',
    },
    {
      question: 'Is food provided?',
      answer: 'Yes! A networking lunch is included with all ticket types. Coffee and refreshments will be available during breaks. VIP ticket holders also get access to an exclusive networking dinner after the event.',
      category: 'Event Details',
    },
    {
      question: 'How can I become a speaker?',
      answer: 'We carefully curate our speaker lineup based on TEDx guidelines and our event theme. If you\'re interested in speaking, please contact our speaker curation team at michael@tedxuniversity.com with your topic proposal.',
      category: 'Participation',
    },
    {
      question: 'Is the event accessible?',
      answer: 'Yes, we strive to make TEDx University accessible to everyone. Our venue is wheelchair accessible, and we provide accommodations for attendees with disabilities. Please contact us in advance if you need specific accommodations.',
      category: 'Accessibility',
    },
    {
      question: 'Can I sponsor the event?',
      answer: 'Absolutely! We offer various sponsorship tiers from Bronze ($1,000+) to Platinum ($10,000+). Each tier includes different benefits like logo placement, VIP seating, and networking opportunities. Contact us for more details.',
      category: 'Sponsorship',
    },
    {
      question: 'What is the dress code?',
      answer: 'The dress code is business casual. We want you to be comfortable while maintaining a professional atmosphere. Many attendees dress smartly but not formally.',
      category: 'Event Details',
    },
    {
      question: 'Can I get a refund if I can\'t attend?',
      answer: 'Tickets are non-refundable but transferable. If you can\'t attend, you can transfer your ticket to someone else by contacting us at least 48 hours before the event.',
      category: 'Tickets',
    },
    {
      question: 'Is parking available?',
      answer: 'Yes, free parking is available at the University Conference Center. We also encourage carpooling and public transportation to reduce our environmental impact.',
      category: 'Event Details',
    },
    {
      question: 'Will there be networking opportunities?',
      answer: 'Yes! Networking is a key part of TEDx University. We have dedicated networking breaks, lunch sessions, and a closing networking event. VIP ticket holders get additional exclusive networking opportunities.',
      category: 'Event Details',
    },
    {
      question: 'How can I stay updated about the event?',
      answer: 'Follow us on social media (@tedxuniversity) and subscribe to our newsletter on our website. We regularly share updates about speakers, schedule changes, and exclusive content.',
      category: 'General',
    },
  ];

  const categories = [
    { id: 'all', name: 'All Questions' },
    { id: 'General', name: 'General' },
    { id: 'Event Details', name: 'Event Details' },
    { id: 'Tickets', name: 'Tickets' },
    { id: 'Participation', name: 'Participation' },
    { id: 'Content', name: 'Content' },
    { id: 'Accessibility', name: 'Accessibility' },
    { id: 'Sponsorship', name: 'Sponsorship' },
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredFaqs = selectedCategory === 'all' 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about TEDx University. 
            Can't find what you're looking for? Contact us directly.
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

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <div key={index} className="card animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-dark-800 pr-4">
                      {faq.question}
                    </h3>
                    <span className="text-primary-600 text-xl transform transition-transform duration-300">
                      {openFaq === index ? '−' : '+'}
                    </span>
                  </div>
                </button>
                
                {openFaq === index && (
                  <div className="px-6 pb-6 animate-fade-in">
                    <p className="text-dark-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-dark-800 mb-2">No questions found</h3>
              <p className="text-dark-600">Try selecting a different category to see more questions.</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
            Still Have Questions?
          </h2>
          <p className="text-lg text-dark-600 mb-8 leading-relaxed">
            Can't find the answer you're looking for? Our team is here to help. 
            Reach out to us and we'll get back to you as soon as possible.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-lg font-semibold text-dark-800 mb-2">Email Us</h3>
              <p className="text-dark-600 text-sm mb-4">Get a detailed response within 24 hours</p>
              <a href="mailto:info@tedxuniversity.com" className="text-primary-600 font-medium">
                info@tedxuniversity.com
              </a>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-lg font-semibold text-dark-800 mb-2">Call Us</h3>
              <p className="text-dark-600 text-sm mb-4">Speak with our team directly</p>
              <a href="tel:+15551234567" className="text-primary-600 font-medium">
                +1 (555) 123-4567
              </a>
            </div>
            
            <div className="card p-6 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-lg font-semibold text-dark-800 mb-2">Live Chat</h3>
              <p className="text-dark-600 text-sm mb-4">Get instant answers during business hours</p>
              <button className="text-primary-600 font-medium">
                Start Chat
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Contact Us
            </button>
            <button className="btn-secondary">
              Download Event Guide
            </button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-secondary-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Quick Links
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Find more information about different aspects of TEDx University.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Event Schedule', icon: '📅', link: '/schedule' },
              { title: 'Our Speakers', icon: '🎤', link: '/speakers' },
              { title: 'Get Tickets', icon: '🎫', link: '/tickets' },
              { title: 'About Us', icon: 'ℹ️', link: '/about' },
              { title: 'Our Team', icon: '👥', link: '/team' },
              { title: 'Sponsors', icon: '🤝', link: '/sponsors' },
              { title: 'Contact', icon: '📞', link: '/contact' },
              { title: 'Past Events', icon: '📚', link: '/past-events' },
            ].map((link, index) => (
              <a
                key={index}
                href={link.link}
                className="card p-6 text-center hover:transform hover:scale-105 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{link.icon}</div>
                <h3 className="text-lg font-semibold text-dark-800">{link.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;