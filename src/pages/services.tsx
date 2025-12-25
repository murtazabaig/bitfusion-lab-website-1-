import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "AI Automation for Businesses",
    image: "/assets/ai-automation.png",
    whatItIs: "End-to-end workflow automation using AI to eliminate manual tasks and accelerate operations",
    whoItsFor: "Businesses spending hours on repetitive tasks, manual data entry, document processing",
    benefits: [
      "Save 200+ hours monthly",
      "Reduce operational costs by 60%",
      "Eliminate human error",
      "Scale operations without hiring"
    ],
    useCases: [
      "Automated invoice processing",
      "Email classification",
      "Customer support automation",
      "Document analysis"
    ],
    technologies: ["Python", "TensorFlow", "OpenAI API", "FastAPI", "Celery"]
  },
  {
    title: "Data Science Solutions",
    image: "/assets/data-science.png",
    whatItIs: "Advanced analytics and predictive modeling to turn raw data into strategic insights",
    whoItsFor: "Companies with data but no actionable insights, seeking competitive advantage through analytics",
    benefits: [
      "Increase forecast accuracy by 40%",
      "Reduce decision-making time",
      "Identify revenue opportunities",
      "Optimize resource allocation"
    ],
    useCases: [
      "Customer behavior analysis",
      "Churn prediction",
      "Market segmentation",
      "Demand forecasting"
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Statistical Analysis"]
  },
  {
    title: "Data Analysis & Dashboards",
    image: "/assets/dashboard-analytics.png",
    whatItIs: "Custom analytics dashboards and real-time business intelligence systems",
    whoItsFor: "Executives and teams needing instant visibility into KPIs and business metrics",
    benefits: [
      "Real-time decision-making",
      "Unified data view",
      "Automated reporting",
      "Improved team alignment"
    ],
    useCases: [
      "Sales dashboards",
      "Operational KPIs",
      "Financial analytics",
      "Marketing performance tracking"
    ],
    technologies: ["Python", "Tableau", "Power BI", "React", "D3.js", "SQL"]
  },
  {
    title: "Machine Learning Models",
    image: "/assets/machine-learning.png",
    whatItIs: "Custom ML models trained on your data to automate predictions and classifications",
    whoItsFor: "Businesses needing intelligent decision-making systems that learn and improve over time",
    benefits: [
      "Automate complex decisions",
      "95%+ accuracy rates",
      "Continuous improvement",
      "Scalable intelligence"
    ],
    useCases: [
      "Fraud detection",
      "Recommendation systems",
      "Image recognition",
      "Natural language processing"
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "MLOps"]
  },
  {
    title: "Custom Python Solutions",
    image: "/assets/python-solutions.png",
    whatItIs: "Tailored Python applications and scripts for unique business processes",
    whoItsFor: "Companies with specific workflows that off-the-shelf software can't solve",
    benefits: [
      "Perfect fit for your process",
      "Full control",
      "Easy integration",
      "Rapid development cycles"
    ],
    useCases: [
      "Data processing pipelines",
      "API integrations",
      "Web scraping",
      "Automation scripts"
    ],
    technologies: ["Python", "FastAPI", "Flask", "Celery", "SQLAlchemy"]
  },
  {
    title: "ERP Customization (Odoo/ERPNext)",
    image: "/assets/erp-customization.png",
    whatItIs: "Custom ERP implementation and module development for enterprise operations",
    whoItsFor: "Growing businesses needing unified systems for inventory, sales, HR, and operations",
    benefits: [
      "Unified business operations",
      "Eliminate data silos",
      "Automate workflows",
      "Reduce manual entry by 80%"
    ],
    useCases: [
      "Inventory management",
      "Sales automation",
      "HR systems",
      "Accounting integration"
    ],
    technologies: ["Odoo", "ERPNext", "Python", "PostgreSQL", "Custom Modules"]
  },
  {
    title: "Backend APIs & Integrations",
    image: "/assets/backend-api.png",
    whatItIs: "Scalable backend systems and seamless third-party integrations",
    whoItsFor: "Companies needing robust APIs, microservices, or connections between multiple platforms",
    benefits: [
      "Reliable performance at scale",
      "Faster feature deployment",
      "Seamless data flow",
      "Reduced integration time"
    ],
    useCases: [
      "REST APIs",
      "Microservices architecture",
      "Payment gateway integration",
      "CRM connections"
    ],
    technologies: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker"]
  },
  {
    title: "Custom Software Development",
    image: "/assets/custom-software.png",
    whatItIs: "End-to-end custom software tailored to your exact business requirements",
    whoItsFor: "Businesses with unique needs that require bespoke solutions",
    benefits: [
      "Complete ownership",
      "Perfect fit for workflow",
      "Competitive advantage",
      "Scalable architecture"
    ],
    useCases: [
      "Internal tools",
      "Workflow management systems",
      "Customer portals",
      "Industry-specific applications"
    ],
    technologies: ["React", "Node.js", "Python", "PostgreSQL", "Cloud Infrastructure"]
  },
  {
    title: "Web & SaaS Development",
    image: "/assets/web-saas.png",
    whatItIs: "Modern web applications and Software-as-a-Service products",
    whoItsFor: "Startups and businesses launching digital products or customer-facing platforms",
    benefits: [
      "Fast time-to-market",
      "Scalable architecture",
      "Modern UX",
      "Subscription-ready infrastructure"
    ],
    useCases: [
      "SaaS platforms",
      "Customer dashboards",
      "E-commerce systems",
      "Progressive web apps"
    ],
    technologies: ["React", "Next.js", "Node.js", "TailwindCSS", "PostgreSQL", "Stripe"]
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-24">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient-blue-violet">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive AI and software development solutions that drive measurable business results
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <GlassCard className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-48 object-contain rounded-lg"
                    />
                    <h2 className="text-3xl font-bold text-foreground mt-6 mb-4">
                      {service.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">What It Is</h3>
                      <p className="text-muted-foreground">{service.whatItIs}</p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Who It's For</h3>
                      <p className="text-muted-foreground">{service.whoItsFor}</p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Business Benefits</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-green-500 mt-1">✓</span>
                            <span className="text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Real-World Use Cases</h3>
                      <div className="flex flex-wrap gap-2">
                        {service.useCases.map((useCase, i) => (
                          <span 
                            key={i}
                            className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm"
                          >
                            {useCase}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-primary mb-2">Technologies We Use</h3>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, i) => (
                          <span 
                            key={i}
                            className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4">
          <GlassCard className="text-center max-w-3xl mx-auto" glow="blue">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss which solution is right for your business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="neon-glow-blue" asChild>
                <Link to="/contact">Schedule a Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#book-demo">Book a Demo</a>
              </Button>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
