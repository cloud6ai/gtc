import { useState } from 'react';
import Section from '../layout/Section';
import { useScrollAnimation } from '../../hooks/useAnimations';

/**
 * Cloud Services section with interactive tabs and scroll animations
 * Inspired by Microsoft Cloud design patterns with modern animations
 */
const CloudServices = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { ref, isVisible } = useScrollAnimation(0.1);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'azure', label: 'Microsoft Azure' },
    { id: 'aws', label: 'AWS Solutions' },
    { id: 'gcp', label: 'Google Cloud' },
    { id: 'multi-cloud', label: 'Multi-Cloud' },
  ];

  const tabContent = {
    overview: {
      title: 'GlobalTechnoCorp Cloud Solutions',
      subtitle: 'The most trusted and comprehensive cloud platform',
      description: 'Our cloud platform products and solutions are industry leaders on their own, but they\'re even better when used together. Gain new efficiencies by uniting Azure, AWS, GCP, and cutting-edge DevOps practices.',
      icon: '🌐',
      image: '/images/cloud-providers/overview.jpg',
      features: [
        'End-to-end cloud architecture and migration',
        'Multi-cloud management and optimization',
        'Enterprise-grade security and compliance',
        '24/7 monitoring and FREE customer support',
      ],
    },
    azure: {
      title: 'Microsoft Azure Excellence',
      subtitle: 'Gold Partner & CSP Direct Provider',
      description: 'As a Microsoft Gold Partner and CSP Direct Provider, we deliver comprehensive Azure solutions from compute to AI services, optimizing your cloud investment with expert guidance.',
      icon: '☁️',
      image: '/images/Azure.png',
      features: [
        'Azure infrastructure design and deployment',
        'Azure AI and Machine Learning integration',
        'Azure DevOps and CI/CD pipelines',
        'Cost optimization and governance',
      ],
    },
    aws: {
      title: 'AWS Advanced Solutions',
      subtitle: 'AWS Advanced Consulting Partner',
      description: 'Leverage the power of Amazon Web Services with our certified expertise. From EC2 to Lambda, we architect scalable, resilient cloud infrastructure tailored to your business needs.',
      icon: '🔶',
      image: '/images/AWS.png',
      features: [
        'AWS infrastructure architecture',
        'Serverless application development',
        'AWS security and compliance',
        'Migration and modernization services',
      ],
    },
    gcp: {
      title: 'Google Cloud Platform',
      subtitle: 'Google Cloud Partner',
      description: 'Harness Google\'s world-class infrastructure for data analytics, machine learning, and containerized applications. We help you leverage GCP\'s unique capabilities for competitive advantage.',
      icon: '🔴',
      image: '/images/googlecloud.png',
      features: [
        'BigQuery and data analytics',
        'Google Kubernetes Engine (GKE)',
        'AI and ML with Vertex AI',
        'Cloud-native application development',
      ],
    },
    'multi-cloud': {
      title: 'Multi-Cloud Strategy',
      subtitle: 'Unified Cloud Management',
      description: 'Design and implement hybrid cloud solutions across Azure, AWS, and GCP. Optimize costs and performance with intelligent workload distribution and unified management.',
      icon: '🔄',
      image: '/images/cloud-providers/multi-cloud.jpg',
      features: [
        'Cross-cloud architecture design',
        'Workload optimization and distribution',
        'Unified monitoring and management',
        'Disaster recovery across clouds',
      ],
    },
  };

  const currentContent = tabContent[activeTab as keyof typeof tabContent];

  return (
    <Section id="cloud-services" className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>
      
      <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-3 tracking-tight">
            Cloud Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Build on the industry's most trusted cloud platforms with our expert guidance
          </p>
        </div>

        {/* Tab Navigation - Enterprise Style */}
        <div className="mb-16">
          <div className="flex flex-wrap justify-center gap-1 border-b border-gray-200">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 font-medium text-sm transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  animation: isVisible ? 'fade-in-up 0.6s ease-out forwards' : 'none'
                }}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 transition-all duration-200" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in-up" key={activeTab}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Image and Features */}
          <div 
            className="order-2 md:order-1 opacity-0"
            style={{
              animation: isVisible ? 'fade-in-up 0.8s ease-out 0.2s forwards' : 'none'
            }}
          >
            <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img 
                src={currentContent.image}
                alt={currentContent.title}
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="space-y-2.5">
                  {currentContent.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 text-white opacity-0"
                      style={{
                        animation: isVisible ? `fade-in-up 0.6s ease-out ${0.4 + index * 0.1}s forwards` : 'none'
                      }}
                    >
                      <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm font-medium leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div 
            className="order-1 md:order-2 space-y-6 opacity-0"
            style={{
              animation: isVisible ? 'fade-in-up 0.8s ease-out 0.3s forwards' : 'none'
            }}
          >
            <div>
              <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2 tracking-tight">
                {currentContent.title}
              </h3>
              <p className="text-base text-blue-600 font-medium">
                {currentContent.subtitle}
              </p>
            </div>
            <p className="text-base text-gray-700 leading-relaxed max-w-xl">
              {currentContent.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a 
                href="#contact" 
                className="inline-flex items-center px-6 py-2.5 bg-blue-600 text-white font-medium text-sm rounded-md hover:bg-blue-700 hover:shadow-lg transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Request Demo
              </a>
              <a 
                href="#testimonials" 
                className="inline-flex items-center px-6 py-2.5 border border-gray-300 text-gray-700 font-medium text-sm rounded-md hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-600"
              >
                See Results
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default CloudServices;
