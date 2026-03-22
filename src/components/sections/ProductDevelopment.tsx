import Section from '../layout/Section';

/**
 * Product Development section
 * Showcases full-stack, API, AI, and SaaS development capabilities
 */
const ProductDevelopment = () => {
  const capabilities = [
    {
      title: 'Full-Stack Development',
      description: 'Modern web applications with React, Angular, Vue.js on the frontend. Node.js, .NET, Python backends with microservices architecture.',
      technologies: ['React', 'TypeScript', 'Node.js', '.NET Core', 'Python'],
    },
    {
      title: 'API Engineering',
      description: 'RESTful and GraphQL APIs with proper versioning, authentication, rate limiting, and comprehensive documentation.',
      technologies: ['REST', 'GraphQL', 'OpenAPI', 'gRPC', 'WebSockets'],
    },
    {
      title: 'AI-Powered Solutions',
      description: 'Integrate machine learning, natural language processing, and AI services into enterprise applications for intelligent automation.',
      technologies: ['Azure AI', 'AWS ML', 'TensorFlow', 'PyTorch', 'OpenAI'],
    },
    {
      title: 'SaaS Architecture',
      description: 'Multi-tenant SaaS platforms with subscription management, analytics, and scalable backend infrastructure.',
      technologies: ['Multi-Tenancy', 'Stripe', 'Auth0', 'Redis', 'PostgreSQL'],
    },
  ];

  return (
    <Section id="products" background="white">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
          Product Development
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
          Transform ideas into production-ready software. We build scalable applications, 
          intelligent APIs, and enterprise SaaS platforms with modern technology stacks.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {capabilities.map((capability) => (
          <div
            key={capability.title}
            className="group bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-blue-600 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">
              {capability.title}
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {capability.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {capability.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Development Process */}
      <div className="mt-20 bg-gradient-to-r from-blue-50 to-gray-50 rounded-lg p-10">
        <h3 className="text-3xl font-semibold mb-8 text-center text-gray-900">
          Our Development Process
        </h3>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-125 group-hover:bg-blue-700 transition-all duration-300 shadow-md group-hover:shadow-xl">
              1
            </div>
            <h4 className="font-semibold text-lg mb-2 text-gray-900">Discovery</h4>
            <p className="text-gray-600 text-sm">Requirements gathering and technical architecture planning</p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-125 group-hover:bg-blue-700 transition-all duration-300 shadow-md group-hover:shadow-xl">
              2
            </div>
            <h4 className="font-semibold text-lg mb-2 text-gray-900">Design</h4>
            <p className="text-gray-600 text-sm">UX/UI design and system architecture with stakeholder feedback</p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-125 group-hover:bg-blue-700 transition-all duration-300 shadow-md group-hover:shadow-xl">
              3
            </div>
            <h4 className="font-semibold text-lg mb-2 text-gray-900">Development</h4>
            <p className="text-gray-600 text-sm">Agile sprints with continuous integration and testing</p>
          </div>
          <div className="text-center group">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 group-hover:scale-125 group-hover:bg-blue-700 transition-all duration-300 shadow-md group-hover:shadow-xl">
              4
            </div>
            <h4 className="font-semibold text-lg mb-2 text-gray-900">Deploy</h4>
            <p className="text-gray-600 text-sm">Production deployment with monitoring and ongoing support</p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ProductDevelopment;
