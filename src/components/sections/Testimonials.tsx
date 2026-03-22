import React from 'react';
import { useScrollAnimation } from '../../hooks/useAnimations';

interface Testimonial {
  company: string;
  logo: React.ReactNode;
  person: string;
  position: string;
  quote: string;
  metric: string;
  metricLabel: string;
}

const testimonials: Testimonial[] = [
  {
    company: 'HealthCare Plus',
    logo: (
      <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        <path d="M12 6v5h5v2h-5v5h-2v-5H5v-2h5V6h2z"/>
      </svg>
    ),
    person: 'Dr. Sarah Mitchell',
    position: 'CIO',
    quote: 'GlobalTechnoCorp transformed our healthcare infrastructure with Azure solutions that reduced our patient data retrieval time by 85%. Their 24/7 support has been invaluable.',
    metric: '$2.3M',
    metricLabel: 'Annual Savings'
  },
  {
    company: 'E-Commerce Giant',
    logo: (
      <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
      </svg>
    ),
    person: 'Mark Rodriguez',
    position: 'VP of Technology',
    quote: 'The multi-cloud strategy implemented by GlobalTechnoCorp gave us 99.99% uptime during peak shopping seasons. Their proactive monitoring caught issues before they impacted customers.',
    metric: '85%',
    metricLabel: 'Incident Reduction'
  },
  {
    company: 'Finance Corp',
    logo: (
      <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
      </svg>
    ),
    person: 'Jennifer Lee',
    position: 'Chief Technology Officer',
    quote: 'Security and compliance were our top concerns. GlobalTechnoCorp delivered a solution that meets all regulatory requirements while improving our transaction processing speed by 60%.',
    metric: '60%',
    metricLabel: 'Faster Processing'
  },
  {
    company: 'Manufacturing Inc',
    logo: (
      <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
      </svg>
    ),
    person: 'Robert Chen',
    position: 'Director of IT',
    quote: 'Their IoT infrastructure solution connected our 50+ factories worldwide. Real-time monitoring and predictive maintenance have reduced downtime by 70%.',
    metric: '98%',
    metricLabel: 'Client Retention'
  }
];

const Testimonials: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Header */}
          <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we've helped organizations transform their infrastructure and achieve measurable results
          </p>
        </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.company}
                className="group bg-white/90 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-100 hover:border-blue-300 opacity-0 transform hover:scale-105"
                style={{
                  animation: isVisible ? `fade-in-up 0.6s ease-out ${index * 0.15}s forwards` : 'none'
                }}
              >
              {/* Company Logo & Metric */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="text-blue-600 group-hover:scale-110 transition-transform duration-300">
                    {testimonial.logo}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{testimonial.company}</h3>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {testimonial.metric}
                  </div>
                  <div className="text-sm text-gray-600">{testimonial.metricLabel}</div>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="mb-6">
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.quote}"</p>
              </blockquote>

              {/* Person */}
              <div className="flex items-center space-x-3 pt-6 border-t border-gray-200">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
                  {testimonial.person.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.person}</div>
                  <div className="text-sm text-gray-600">{testimonial.position}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

          {/* CTA Section */}
          <div 
            className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-12 text-center text-white shadow-2xl relative overflow-hidden opacity-0"
            style={{
              animation: isVisible ? 'fade-in-up 0.8s ease-out 0.6s forwards' : 'none'
            }}
          >
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            
            <div className="relative z-10">
          <h3 className="text-3xl font-bold mb-4">
            Join These Industry Leaders
          </h3>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Experience the same level of excellence and results. Get started with a FREE consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              Get FREE Consultation{' '}
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button className="px-8 py-4 bg-blue-800/50 backdrop-blur-sm text-white rounded-xl font-semibold text-lg hover:bg-blue-800 transition-all duration-300 border border-white/30">
              View Case Studies
            </button>
          </div>
            <p className="mt-6 text-sm text-blue-100">
              ✓ 90-Day Performance Guarantee • ✓ FREE 24/7 Support • ✓ No Long-term Contracts
            </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
