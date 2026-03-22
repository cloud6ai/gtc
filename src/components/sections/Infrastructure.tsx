import { useScrollAnimation } from '../../hooks/useAnimations';

const solutions = [
  {
    id: 'ha',
    number: '01',
    title: 'High Availability Architecture',
    description:
      'Fault-tolerant systems with active-active redundancy, intelligent load balancing, and auto-scaling that guarantee 99.99% uptime across all your workloads.',
    gradient: 'from-blue-500 to-cyan-400',
    shadowColor: 'rgba(6,182,212,0.35)',
    stat: '99.99%',
    statLabel: 'Uptime SLA',
    features: ['Multi-region active-active', 'Intelligent load balancing', 'Auto-scaling policies', 'Zero-downtime deployments'],
    icon: (
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12H3m18 0h-2M5.636 5.636L4.222 4.222m15.556 15.556l-1.414-1.414M12 5V3m0 18v-2M8.464 8.464a5 5 0 107.072 7.072 5 5 0 00-7.072-7.072z" />
      </svg>
    ),
  },
  {
    id: 'dr',
    number: '02',
    title: 'Disaster Recovery',
    description:
      'Enterprise DR planning with geo-redundancy, automated failover systems, and thoroughly tested recovery procedures that protect your business continuity.',
    gradient: 'from-emerald-500 to-teal-400',
    shadowColor: 'rgba(16,185,129,0.35)',
    stat: '< 1 Hour',
    statLabel: 'Recovery Time (RTO)',
    features: ['Geo-redundant backups', 'Automated failover triggers', 'RPO < 15 minutes', 'Regular DR drills & validation'],
    icon: (
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    id: 'network',
    number: '03',
    title: 'Network Architecture',
    description:
      'Secure, scalable network design with zero-trust principles, private peering, CDN integration, and optimised routing for global low-latency performance.',
    gradient: 'from-violet-500 to-purple-400',
    shadowColor: 'rgba(139,92,246,0.35)',
    stat: '< 10ms',
    statLabel: 'Global Latency',
    features: ['Zero-trust networking', 'Private peering & VPN', 'CDN & edge computing', 'DDoS protection & WAF'],
    icon: (
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    id: 'server',
    number: '04',
    title: 'Server Management',
    description:
      'Expert administration of Linux and Windows Server environments â€” hardening, optimisation, Active Directory, and enterprise-grade 24/7 NOC monitoring.',
    gradient: 'from-orange-500 to-amber-400',
    shadowColor: 'rgba(245,158,11,0.35)',
    stat: '24/7',
    statLabel: 'NOC Monitoring',
    features: ['Linux & Windows Server', 'Active Directory & IAM', 'Automated patch management', 'Performance optimisation & tuning'],
    icon: (
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
  },
  {
    id: 'storage',
    number: '05',
    title: 'Storage & Database',
    description:
      'Object, block, and file storage combined with expert DBA services for PostgreSQL, MySQL, SQL Server, and MongoDB â€” optimised, replicated, and always-on.',
    gradient: 'from-rose-500 to-pink-400',
    shadowColor: 'rgba(244,63,94,0.35)',
    stat: 'PB Scale',
    statLabel: 'Data Managed',
    features: ['Multi-cloud object storage', 'Database replication & HA', 'Automated backups & PITR', 'Query optimisation & tuning'],
    icon: (
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
  },
  {
    id: 'security',
    number: '06',
    title: 'Security & Compliance',
    description:
      'End-to-end security frameworks with identity management, encryption, threat detection, SIEM integration, and GDPR/HIPAA/SOC 2 compliance built in.',
    gradient: 'from-red-500 to-orange-400',
    shadowColor: 'rgba(239,68,68,0.35)',
    stat: 'SOC 2',
    statLabel: 'Certified',
    features: ['Zero-trust security model', 'Threat detection & SIEM', 'GDPR Â· HIPAA Â· SOC 2 Â· PCI', 'Penetration testing & audits'],
    icon: (
      <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const infraStats = [
  { value: '99.99%', label: 'Average Uptime SLA' },
  { value: '< 1 hr', label: 'Disaster Recovery RTO' },
  { value: '500+', label: 'Infra Deployments' },
  { value: '24/7', label: 'NOC Monitoring' },
];

const Infrastructure = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section
      id="infrastructure"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(175deg, #080f1e 0%, #0d1f3c 55%, #080f1e 100%)' }}
    >
      {/* Dot-grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(100,160,255,0.14) 1px, transparent 0)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Ambient glow orbs */}
      <div
        className="absolute top-0 left-1/4 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.1) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,207,255,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">

        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <span className="section-badge mb-5 inline-flex">
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />{' '}
            Enterprise Infrastructure
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Infrastructure Solutions
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Battle-tested infrastructure engineered for enterprise workloads â€” resilient, scalable, and built to last.
          </p>
        </div>

        {/* Solution cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {solutions.map((solution, index) => (
            <div
              key={solution.id}
              className="group relative rounded-2xl p-6 overflow-hidden border border-white/[0.08] hover:border-white/20 transition-all duration-300 hover:-translate-y-1.5 opacity-0"
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                animation: isVisible ? `fade-in-up 0.55s ease-out ${index * 0.07}s both` : 'none',
              }}
            >
              {/* Gradient hover wash */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300 rounded-2xl`} />

              {/* Number */}
              <div className="text-[11px] font-bold tracking-[0.15em] text-slate-600 uppercase mb-4">
                {solution.number}
              </div>

              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${solution.gradient} mb-5 group-hover:scale-110 transition-transform duration-300`}
                style={{ width: '52px', height: '52px', flexShrink: 0, boxShadow: `0 8px 24px ${solution.shadowColor}` }}
              >
                {solution.icon}
              </div>

              <h3 className="text-[17px] font-bold text-white mb-2 leading-snug">
                {solution.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {solution.description}
              </p>

              {/* Features */}
              <ul className="space-y-1.5 mb-5">
                {solution.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="w-1 h-1 rounded-full bg-cyan-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Stat + link */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between mt-auto">
                <div>
                  <div className={`text-xl font-bold bg-gradient-to-r ${solution.gradient} bg-clip-text text-transparent`}>
                    {solution.stat}
                  </div>
                  <div className="text-[11px] text-slate-500 uppercase tracking-wide mt-0.5">
                    {solution.statLabel}
                  </div>
                </div>
                <a
                  href="#contact"
                  className="flex items-center gap-1 text-xs text-slate-500 hover:text-white transition-colors duration-200 group/link"
                >
                  Learn more
                  <svg className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 opacity-0"
          style={{ animation: isVisible ? 'fade-in-up 0.7s ease-out 0.5s both' : 'none' }}
        >
          {infraStats.map((stat) => (
            <div
              key={stat.label}
              className="text-center py-5 px-4 rounded-xl border border-white/[0.08]"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="text-center opacity-0"
          style={{ animation: isVisible ? 'fade-in-up 0.7s ease-out 0.65s both' : 'none' }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200"
              style={{ boxShadow: '0 4px 20px rgba(37,99,235,0.4)' }}
            >
              Schedule Infrastructure Review
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#testimonials"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg border border-white/20 text-slate-300 hover:text-white hover:border-white/40 font-semibold text-sm transition-all duration-200"
            >
              View Case Studies
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Infrastructure;
