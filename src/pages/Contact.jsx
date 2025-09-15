import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'info@tedxuniversity.com',
      description: 'Send us an email anytime',
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Call us during business hours',
    },
    {
      icon: '📍',
      title: 'Address',
      value: 'University Campus, Building A',
      description: 'Visit us at our office',
    },
    {
      icon: '⏰',
      title: 'Hours',
      value: 'Mon-Fri: 9AM-6PM',
      description: 'We\'re here to help',
    },
  ];

  const teamContacts = [
    {
      name: 'Sarah Johnson',
      role: 'Event Director',
      email: 'sarah@tedxuniversity.com',
      phone: '+1 (555) 123-4568',
      image: '👩‍💼',
    },
    {
      name: 'Michael Chen',
      role: 'Speaker Curation',
      email: 'michael@tedxuniversity.com',
      phone: '+1 (555) 123-4569',
      image: '👨‍🎤',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Logistics Manager',
      email: 'emma@tedxuniversity.com',
      phone: '+1 (555) 123-4570',
      image: '👩‍🔧',
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
      alert('Thank you for your message! We\'ll get back to you soon.');
    }, 2000);
  };

  return (
    <div className="gradient-bg">
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Have questions about TEDx University? We'd love to hear from you. 
            Reach out to our team and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Contact Information
            </h2>
            <p className="text-lg text-dark-600 max-w-2xl mx-auto">
              Multiple ways to reach our team and get the information you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="card p-6 text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl mb-4">{info.icon}</div>
                <h3 className="text-xl font-semibold text-dark-800 mb-2">{info.title}</h3>
                <p className="text-primary-600 font-medium mb-2">{info.value}</p>
                <p className="text-dark-600 text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Team */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="card p-8">
              <h2 className="text-3xl font-bold text-dark-800 mb-6">Send us a Message</h2>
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

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-dark-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Team Contacts */}
            <div>
              <h2 className="text-3xl font-bold text-dark-800 mb-8">Meet Our Team</h2>
              <div className="space-y-6">
                {teamContacts.map((member, index) => (
                  <div key={index} className="card p-6 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex items-start space-x-4">
                      <div className="text-4xl">{member.image}</div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-dark-800 mb-1">{member.name}</h3>
                        <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                        <div className="space-y-2 text-sm text-dark-600">
                          <p><span className="font-medium">Email:</span> {member.email}</p>
                          <p><span className="font-medium">Phone:</span> {member.phone}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-dark-800 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-dark-600">
              Quick answers to common questions about TEDx University.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: 'When and where is the event?',
                answer: 'TEDx University will be held on October 27, 2025, from 9:00 AM to 6:00 PM at the University Conference Center on Main Campus.',
              },
              {
                question: 'How can I get tickets?',
                answer: 'Tickets are available on our Tickets page. We offer Early Bird, Standard, and VIP packages to suit different needs and budgets.',
              },
              {
                question: 'Can I volunteer at the event?',
                answer: 'Yes! We\'re always looking for passionate volunteers. Please contact our logistics team for more information about volunteer opportunities.',
              },
              {
                question: 'Will the talks be recorded?',
                answer: 'Yes, all talks will be recorded and made available to attendees after the event. VIP ticket holders get early access to the recordings.',
              },
              {
                question: 'What should I bring to the event?',
                answer: 'Just bring yourself and an open mind! We\'ll provide all necessary materials. You may want to bring a notebook for taking notes.',
              },
            ].map((faq, index) => (
              <div key={index} className="card p-6 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <h3 className="text-lg font-semibold text-dark-800 mb-3">{faq.question}</h3>
                <p className="text-dark-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
            Ready to Join Us?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Don't miss out on this transformative experience. Get your tickets now 
            and be part of TEDx University 2025.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Get Tickets Now
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              View Schedule
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;