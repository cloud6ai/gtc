import { useEffect, useState } from 'react';

const heroImages = [
  { url: '/images/1.jpg', alt: 'Professional Business Scene 1' },
  { url: '/images/2.jpg', alt: 'Professional Business Scene 2' },
  { url: '/images/3.jpg', alt: 'Professional Business Scene 3' },
  { url: '/images/4.jpg', alt: 'Professional Business Scene 4' },
  { url: '/images/5.jpg', alt: 'Professional Business Scene 5' },
  { url: '/images/6.jpg', alt: 'Professional Business Scene 6' },
  { url: '/images/7.jpg', alt: 'Professional Business Scene 7' },
  { url: '/images/8.jpg', alt: 'Professional Business Scene 8' },
  { url: '/images/9.jpg', alt: 'Professional Business Scene 9' },
  { url: '/images/10.jpg', alt: 'Professional Business Scene 10' },
  { url: '/images/11.jpg', alt: 'Professional Business Scene 11' },
];

const certifications = [
  { bg: 'bg-blue-600', title: 'Microsoft Gold Partner', subtitle: 'Azure Cloud Platform', path: 'M0 0h11.377v11.372H0zm12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zm12.623 0H24V24H12.623z' },
  { bg: 'bg-blue-600', title: 'Microsoft CSP', subtitle: 'Direct Provider', path: 'M0 0h11.377v11.372H0zm12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zm12.623 0H24V24H12.623z' },
  { bg: 'bg-orange-500', title: 'AWS Advanced Partner', subtitle: 'Certified Solutions', path: 'M18.75 11.35a4.32 4.32 0 00-.79-.08 3.9 3.9 0 00-2.59 1l-4.32 3.85-2-1.59a5.75 5.75 0 00-7.74 8.46h.11a9.87 9.87 0 005.82 1.88c4.6 0 8.13-2.74 10.16-5.61A7.72 7.72 0 0018.75 11.35z' },
  { bg: 'bg-red-500', title: 'Google Cloud Partner', subtitle: 'GCP Certified', path: 'M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L19.82 8 12 11.82 4.18 8 12 4.18z' },
  { bg: 'bg-blue-500', title: 'Kubernetes Certified', subtitle: 'CKA · CKAD', path: 'M10.9 2.1l-3.2 3.2L4.5 2.1 1.3 5.3l3.2 3.2-3.2 3.2 3.2 3.2 3.2-3.2 3.2 3.2 3.2-3.2-3.2-3.2 3.2-3.2-3.2-3.2-3.2 3.2z' },
];

const stats = [
  { value: '100+', label: 'Enterprise Clients' },
  { value: '150+', label: 'Certifications' },
  { value: '98%', label: 'Client Retention' },
  { value: '24/7', label: 'FREE Support' },
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <img
            key={image.url}
            src={image.url}
            alt={image.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ objectPosition: 'center center' }}
          />
        ))}
        {/* Strong left-side gradient anchors text against any background image */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-900/20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"></div>
      </div>

      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10 w-full py-24">
        <div className="max-w-2xl">

          {/* Trust badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-7 animate-fade-in-up"
            style={{ animationDelay: '0s' }}
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-sm text-white font-medium">Trusted by 100+ Enterprises Worldwide</span>
          </div>

          {/* Headline — single animated block, no per-line stagger */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08] mb-6 tracking-tight animate-fade-in-up"
            style={{ animationDelay: '0.15s' }}
          >
            Transform Your Business<br />
            <span className="bg-gradient-to-r from-blue-300 via-cyan-200 to-white bg-clip-text text-transparent">
              with Cloud Excellence
            </span><br />
            & AI Innovation
          </h1>

          {/* Subtext */}
          <p
            className="text-base md:text-lg text-slate-300 mb-9 leading-relaxed max-w-lg animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            Premier cloud service provider with certified engineers across Azure, AWS, and Google Cloud—delivering AI-powered automation that transforms how your business operates.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3 mb-14 animate-fade-in-up"
            style={{ animationDelay: '0.45s' }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base rounded-md transition-all duration-200 shadow-lg shadow-blue-900/50"
            >
              Get Free Consultation
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#why-choose-us"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold text-base border border-white/25 rounded-md hover:bg-white/20 hover:border-white/40 transition-all duration-200"
            >
              Why Choose Us
              <svg
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Stats Row */}
          <div
            className="flex flex-wrap gap-x-10 gap-y-5 animate-fade-in-up"
            style={{ animationDelay: '0.6s' }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-blue-300 font-medium uppercase tracking-wide mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certified Partners Row */}
        <div
          className="mt-16 pt-8 border-t border-white/10 animate-fade-in-up"
          style={{ animationDelay: '0.75s' }}
        >
          <p className="text-[11px] text-blue-300/70 uppercase tracking-[0.2em] font-medium mb-4">
            Certified Partners
          </p>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex items-center gap-2.5 px-3.5 py-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-lg hover:bg-white/20 hover:border-white/30 transition-all duration-200"
              >
                <div className={`w-7 h-7 flex-shrink-0 flex items-center justify-center ${cert.bg} rounded`}>
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d={cert.path} />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-white leading-tight">{cert.title}</div>
                  <div className="text-[10px] text-blue-300/80 leading-tight">{cert.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroImages.map((img, index) => (
          <button
            key={img.url}
            onClick={() => setCurrentImage(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentImage
                ? 'w-8 h-2 bg-white'
                : 'w-2 h-2 bg-white/35 hover:bg-white/60'
            }`}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
