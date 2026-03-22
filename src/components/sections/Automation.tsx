import Section from '../layout/Section';
import Card from '../common/Card';

/**
 * Automation & DevOps section
 * Clean, icon-based cards following enterprise design standards
 */
const Automation = () => {
  const services = [
    {
      title: 'CI/CD Pipelines',
      description: 'Automated build, test, and deployment pipelines with GitHub Actions, Azure DevOps, Jenkins, and GitLab CI.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      ),
    },
    {
      title: 'Kubernetes Orchestration',
      description: 'Container orchestration with K8s, including AKS, EKS, and GKE. Helm charts, service mesh, and cluster management.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L19.82 8 12 11.82 4.18 8 12 4.18zm-8 12.64V9.18l8 4.64v7.64l-8-4.64zm10 4.64v-7.64l8-4.64v7.64l-8 4.64z" />
        </svg>
      ),
    },
    {
      title: 'Infrastructure as Code',
      description: 'Terraform, ARM templates, CloudFormation. Version-controlled infrastructure with automated provisioning and drift detection.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
        </svg>
      ),
    },
    {
      title: 'Configuration Management',
      description: 'Ansible, Chef, Puppet automation. Maintain consistent configurations across thousands of servers with declarative management.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z" />
        </svg>
      ),
    },
    {
      title: 'Monitoring & Observability',
      description: 'Prometheus, Grafana, ELK Stack, Azure Monitor. Real-time metrics, logging, tracing, and alerting for proactive operations.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
        </svg>
      ),
    },
    {
      title: 'GitOps Workflows',
      description: 'Git-based deployment strategies with ArgoCD and Flux. Declarative deployments with automated synchronization and rollback.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM10 17l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      ),
    },
    {
      title: 'Secret Management',
      description: 'HashiCorp Vault, Azure Key Vault, AWS Secrets Manager. Secure credential rotation, encryption, and access control.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
        </svg>
      ),
    },
    {
      title: 'Automated Testing',
      description: 'Integration, unit, and end-to-end testing automation. Quality gates, performance testing, and continuous validation.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z" />
        </svg>
      ),
    },
  ];

  return (
    <Section id="automation" background="gray">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
          Automation & DevOps
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
          Accelerate delivery with modern DevOps practices. From CI/CD to Kubernetes, 
          we automate infrastructure and deployments for rapid, reliable releases.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service) => (
          <Card
            key={service.title}
            title={service.title}
            description={service.description}
            icon={service.icon}
          />
        ))}
      </div>
    </Section>
  );
};

export default Automation;
