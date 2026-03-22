import { useState } from 'react';
import Section from '../layout/Section';

/**
 * About section with industry solutions
 * Inspired by Microsoft Cloud industry-focused design
 */
const About = () => {
  const [activeIndustry, setActiveIndustry] = useState('healthcare');

  const industries = [
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'manufacturing', label: 'Manufacturing' },
    { id: 'retail', label: 'Retail' },
    { id: 'finance', label: 'Financial Services' },
    { id: 'education', label: 'Education' },
  ];

  const industryContent = {
    healthcare: {
      title: 'Healthcare & Life Sciences',
      description: 'Transform patient care with secure, compliant cloud solutions. HIPAA-compliant infrastructure, EHR integration, and AI-powered diagnostics.',
      icon: '🏥',
      benefits: [
        'HIPAA-compliant cloud infrastructure',
        'EHR/EMR system integration',
        'Telemedicine platform development',
        'AI-powered diagnostic tools',
      ],
    },
    manufacturing: {
      title: 'Manufacturing & IoT',
      description: 'Optimize production with IoT, predictive maintenance, and supply chain automation. Real-time monitoring and data-driven decision making.',
      icon: '🏭',
      benefits: [
        'IoT device integration and management',
        'Predictive maintenance systems',
        'Supply chain optimization',
        'Real-time production monitoring',
      ],
    },
    retail: {
      title: 'Retail & E-Commerce',
      description: 'Create exceptional shopping experiences with scalable e-commerce platforms, inventory management, and personalized customer engagement.',
      icon: '🛒',
      benefits: [
        'Scalable e-commerce platforms',
        'Inventory management systems',
        'Customer analytics and personalization',
        'Omnichannel retail solutions',
      ],
    },
    finance: {
      title: 'Financial Services',
      description: 'Build secure, compliant fintech solutions with advanced fraud detection, risk management, and regulatory compliance automation.',
      icon: '💰',
      benefits: [
        'SOC 2 and PCI DSS compliance',
        'Fraud detection and prevention',
        'Risk management systems',
        'Blockchain and cryptocurrency solutions',
      ],
    },
    education: {
      title: 'Education Technology',
      description: 'Transform learning with cloud-based LMS, virtual classrooms, and AI-powered personalized education platforms.',
      icon: '🎓',
      benefits: [
        'Cloud-based LMS platforms',
        'Virtual classroom infrastructure',
        'Student data analytics',
        'AI-powered personalized learning',
      ],
    },
  };

  const currentIndustry = industryContent[activeIndustry as keyof typeof industryContent];

  return (
    <Section id="about" className="bg-gradient-to-br from-gray-50 to-white">
      {/* Company Overview */}
      <div className="text-center mb-20 animate-fade-in-up">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          About GlobalTechnoCorp
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Engineering excellence meets enterprise innovation. As a Microsoft Gold Partner and CSP Direct Provider,
          we deliver world-class cloud solutions across Azure, AWS, and GCP.
        </p>
        
        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-gray-600">FREE Support</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">99.99%</div>
            <div className="text-gray-600">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
        </div>
      </div>

      {/* Industry Solutions */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Industry Solutions
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tailored cloud solutions for your industry's unique challenges
          </p>
        </div>

        {/* Industry Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((industry) => (
              <button
                key={industry.id}
                onClick={() => setActiveIndustry(industry.id)}
                className={`px-6 py-3 font-semibold rounded-full transition-all duration-300 ${
                  activeIndustry === industry.id
                    ? 'bg-blue-600 text-white shadow-lg scale-110'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                {industry.label}
              </button>
            ))}
          </div>
        </div>

        {/* Industry Content */}
        <div className="animate-fade-in-up" key={activeIndustry}>
          <div className="grid md:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-12 shadow-xl">
            {/* Image Side */}
            <div className="order-2 md:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img 
                  src={{
                    healthcare: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=500&fit=crop',
                    manufacturing: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=500&fit=crop',
                    retail: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600&h=500&fit=crop',
                    finance: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=500&fit=crop',
                    education: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=500&fit=crop',
                  }[activeIndustry]}
                  alt={currentIndustry.title}
                  className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="text-6xl mb-4">{currentIndustry.icon}</div>
                  <div className="space-y-2">
                    {currentIndustry.benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-white text-sm bg-white/20 backdrop-blur-md rounded-lg p-2 border border-white/30"
                      >
                        <span className="text-lg flex-shrink-0">✓</span>
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="order-1 md:order-2 space-y-6">
              <h4 className="text-3xl md:text-4xl font-bold text-gray-900">
                {currentIndustry.title}
              </h4>
              <p className="text-lg text-gray-700 leading-relaxed">
                {currentIndustry.description}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
                  View Solutions
                </button>
                <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all duration-300">
                  Case Studies
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-900 rounded-3xl p-12 text-white shadow-2xl">
        <div className="text-center mb-10">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Our Certifications
          </h3>
          <p className="text-xl opacity-90">
            Industry-recognized expertise across all major cloud platforms
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h4 className="text-xl font-bold mb-3">Microsoft</h4>
            <ul className="space-y-2 text-sm">
              <li>✓ Gold Partner - Cloud Platform</li>
              <li>✓ CSP Direct Provider</li>
              <li>✓ Azure Solutions Architect</li>
              <li>✓ Azure DevOps Engineer</li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h4 className="text-xl font-bold mb-3">Amazon Web Services</h4>
            <ul className="space-y-2 text-sm">
              <li>✓ AWS Advanced Consulting Partner</li>
              <li>✓ Solutions Architect Professional</li>
              <li>✓ DevOps Engineer Professional</li>
              <li>✓ SysOps Administrator</li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h4 className="text-xl font-bold mb-3">Google Cloud</h4>
            <ul className="space-y-2 text-sm">
              <li>✓ Google Cloud Partner</li>
              <li>✓ Professional Cloud Architect</li>
              <li>✓ Data Engineer Professional</li>
              <li>✓ Cloud DevOps Engineer</li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h4 className="text-xl font-bold mb-3">Kubernetes</h4>
            <ul className="space-y-2 text-sm">
              <li>✓ Kubernetes Certified Service Provider</li>
              <li>✓ CKA - Certified Administrator</li>
              <li>✓ CKAD - Application Developer</li>
              <li>✓ CKS - Certified Security Specialist</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
