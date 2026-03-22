import Section from '../layout/Section';
import { useScrollAnimation } from '../../hooks/useAnimations';

/**
 * Why Choose Us - Competitive Differentiators
 * Show what makes us unique and valuable
 */
const WhyChooseUs = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const differentiators = [
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: 'text-blue-600',
      title: 'Results-Driven Approach',
      description: 'We focus on business outcomes, not just technology. Every solution is designed to deliver measurable ROI within 6-12 months.',
      metric: '6-12 months',
      metricLabel: 'Average ROI Timeline',
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      color: 'text-purple-600',
      title: 'Certified Expertise',
      description: 'Our team holds 150+ certifications across Azure, AWS, GCP, and specialized technologies. We\'re Microsoft Gold Partners and AWS Advanced Partners.',
      metric: '150+',
      metricLabel: 'Team Certifications',
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'text-green-600',
      title: 'Transparent Pricing',
      description: 'No hidden fees, no surprises. Fixed-price projects and clear monthly retainers. Plus, FREE 24/7 customer support included with every engagement.',
      metric: '100% FREE',
      metricLabel: 'Customer Support',
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      color: 'text-yellow-600',
      title: 'Rapid Deployment',
      description: 'Our proven methodologies and automation frameworks enable 3x faster implementations than industry average, without compromising quality.',
      metric: '3x Faster',
      metricLabel: 'Than Industry Average',
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      color: 'text-red-600',
      title: 'Security First',
      description: 'Every solution is built with enterprise-grade security. SOC 2, HIPAA, PCI DSS compliance as standard, not optional extras.',
      metric: '99.9%',
      metricLabel: 'Security Compliance',
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'text-indigo-600',
      title: 'True Partnership',
      description: 'We become an extension of your team. Dedicated account managers, quarterly business reviews, and proactive optimization recommendations.',
      metric: '98%',
      metricLabel: 'Client Retention Rate',
    },
  ];

  return (
    <Section id="why-choose-us" className="bg-white relative overflow-hidden">
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(37,99,235,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.03) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

      <div ref={ref} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-3 tracking-tight">
            Why Global Enterprises Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We don't just implement technology. We drive business transformation with proven results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {differentiators.map((item, index) => (
            <div
              key={item.title}
              className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-400 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden opacity-0"
              style={{
                animation: isVisible ? `fade-in-up 0.55s ease-out ${index * 0.08}s both` : 'none',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
              }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className={`${item.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {item.icon.props.children}
                </svg>
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2 tracking-tight">{item.title}</h3>
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">{item.description}</p>
              <div className="pt-4 border-t border-gray-100 flex items-end justify-between">
                <div>
                  <div className={`text-2xl font-bold ${item.color} mb-0.5`}>{item.metric}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">{item.metricLabel}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Section */}
        <div
          className="max-w-4xl mx-auto rounded-2xl p-10 text-center relative overflow-hidden opacity-0"
          style={{
            animation: isVisible ? 'fade-in-up 0.8s ease-out 0.6s both' : 'none',
            background: 'linear-gradient(135deg, #080f1e 0%, #0d1f3c 100%)',
            boxShadow: '0 24px 64px rgba(37,99,235,0.25)',
          }}
        >
          {/* Dot-grid overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(100,160,255,0.13) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
          {/* Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.2) 0%, transparent 70%)' }} />
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', boxShadow: '0 8px 24px rgba(6,182,212,0.35)' }}>
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Our Performance Guarantee
            </h3>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              We're so confident in our solutions that we guarantee measurable improvements within 90 days — or we work for free until you see results.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[['90 Days', 'To See Results'], ['100%', 'Satisfaction Rate'], ['$0', 'Risk to You']].map(([val, lbl]) => (
                <div key={lbl} className="rounded-xl py-5 px-4 border border-white/[0.1]" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <div className="text-2xl font-bold text-white mb-1">{val}</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">{lbl}</div>
                </div>
              ))}
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200" style={{ boxShadow: '0 4px 20px rgba(37,99,235,0.4)' }}>
              Claim Your Guarantee
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default WhyChooseUs;
