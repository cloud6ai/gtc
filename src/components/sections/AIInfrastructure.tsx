import Section from '../layout/Section';

/**
 * AI-Powered Infrastructure Solutions
 * Stunning pro-level corporate design with modern gradient cards
 */
const AIInfrastructure = () => {
  const solutions = [
    {
      title: 'AI-Powered Monitoring',
      description: 'Intelligent infrastructure monitoring with predictive analytics and anomaly detection',
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-cyan-500',
      features: [
        'Real-time anomaly detection with machine learning',
        'Predictive failure analysis and prevention',
        'Intelligent alerting with noise reduction',
        'Automated root cause analysis',
      ],
    },
    {
      title: 'Self-Healing Infrastructure',
      description: 'Automated remediation and self-recovery systems that fix issues before they impact users',
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      gradient: 'from-green-500 to-emerald-500',
      features: [
        'Automated incident response and remediation',
        'Self-recovering services and containers',
        'Intelligent rollback mechanisms',
        'Auto-scaling based on AI predictions',
      ],
    },
    {
      title: 'AIOps Platform',
      description: 'Complete AI for IT Operations platform combining monitoring, analysis, and automation',
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      gradient: 'from-purple-500 to-pink-500',
      features: [
        'Log analytics with natural language processing',
        'Correlation of metrics across services',
        'Performance optimization recommendations',
        'Capacity planning with ML forecasting',
      ],
    },
    {
      title: 'Intelligent Security',
      description: 'AI-driven security monitoring and automated threat response for your infrastructure',
      icon: (
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      gradient: 'from-red-500 to-orange-500',
      features: [
        'Real-time threat detection and prevention',
        'Behavioral analysis and anomaly detection',
        'Automated security patching',
        'Compliance monitoring and reporting',
      ],
    },
  ];

  return (
    <Section id="ai-infrastructure" className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background Tech Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgb(59, 130, 246) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(59, 130, 246) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block mb-4">
            <span className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-sm font-bold shadow-lg">
              AI-POWERED AUTOMATION
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Intelligent Infrastructure Automation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Harness the power of AI to monitor, optimize, and automate your infrastructure. 
            Reduce downtime, predict issues before they occur, and let machines handle the heavy lifting.
          </p>
        </div>

        {/* Modern Gradient Card Design */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-200 overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Hover Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="relative z-10 p-8">
                {/* Modern Icon Design */}
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${solution.gradient} text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  {solution.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {solution.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {solution.description}
                </p>

                {/* Features with Custom Checkmarks */}
                <div className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${solution.gradient} flex items-center justify-center mt-0.5`}>
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section with Glassmorphism */}
        <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 rounded-3xl p-12 text-white shadow-2xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                radial-gradient(circle at 2px 2px, white 1px, transparent 0)
              `,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Real-World AI Automation Benefits
              </h3>
              <p className="text-xl opacity-90">
                Proven results from enterprise deployments
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center backdrop-blur-sm bg-white/10 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl font-bold mb-2">85%</div>
                <div className="text-lg opacity-90 font-semibold">Reduction in Manual Alerts</div>
                <div className="text-sm opacity-75 mt-2">AI filters noise and prioritizes critical issues</div>
              </div>

              <div className="text-center backdrop-blur-sm bg-white/10 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl font-bold mb-2">60%</div>
                <div className="text-lg opacity-90 font-semibold">Faster Issue Resolution</div>
                <div className="text-sm opacity-75 mt-2">Automated root cause analysis and remediation</div>
              </div>

              <div className="text-center backdrop-blur-sm bg-white/10 rounded-2xl p-6 border border-white/20">
                <div className="text-5xl font-bold mb-2">99.99%</div>
                <div className="text-lg opacity-90 font-semibold">Uptime Achievement</div>
                <div className="text-sm opacity-75 mt-2">Predictive maintenance prevents outages</div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <button className="px-10 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
                See AI Solutions in Action
              </button>
            </div>
          </div>
        </div>

        {/* Technology Stack - Corporate Style */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-600 mb-6 font-bold uppercase tracking-wider">Powered By Leading AI Technologies</p>
          <div className="flex flex-wrap justify-center gap-6 items-center">
            <div className="px-6 py-3 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <span className="font-bold text-gray-800">TensorFlow</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <span className="font-bold text-gray-800">PyTorch</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <span className="font-bold text-gray-800">Azure AI</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <span className="font-bold text-gray-800">AWS SageMaker</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <span className="font-bold text-gray-800">Prometheus</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <span className="font-bold text-gray-800">Grafana</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <span className="font-bold text-gray-800">Datadog</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default AIInfrastructure;
