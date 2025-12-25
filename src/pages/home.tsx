import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Sparkles, 
  BarChart3, 
  LineChart, 
  Brain, 
  Code2, 
  Settings, 
  Server, 
  Laptop, 
  Globe,
  CheckCircle2,
  TrendingUp,
  Shield,
  Zap,
  Users
} from "lucide-react";

const services = [
  {
    title: "AI Automation for Businesses",
    description: "Eliminate manual tasks and accelerate operations with intelligent automation systems.",
    icon: Sparkles,
    image: "/assets/ai-automation.png",
  },
  {
    title: "Data Science Solutions",
    description: "Turn raw data into strategic insights with advanced analytics and predictive modeling.",
    icon: BarChart3,
    image: "/assets/data-science.png",
  },
  {
    title: "Data Analysis & Dashboards",
    description: "Real-time business intelligence systems for instant visibility into your KPIs.",
    icon: LineChart,
    image: "/assets/dashboard-analytics.png",
  },
  {
    title: "Machine Learning Models",
    description: "Custom ML models that automate predictions and classifications with 95%+ accuracy.",
    icon: Brain,
    image: "/assets/machine-learning.png",
  },
  {
    title: "Custom Python Solutions",
    description: "Tailored Python applications for unique business processes and workflows.",
    icon: Code2,
    image: "/assets/python-solutions.png",
  },
  {
    title: "ERP Customization",
    description: "Unified ERP systems for inventory, sales, HR, and operations management.",
    icon: Settings,
    image: "/assets/erp-customization.png",
  },
  {
    title: "Backend APIs & Integrations",
    description: "Scalable backend systems and seamless third-party integrations.",
    icon: Server,
    image: "/assets/backend-api.png",
  },
  {
    title: "Custom Software Development",
    description: "End-to-end custom software tailored to your exact business requirements.",
    icon: Laptop,
    image: "/assets/custom-software.png",
  },
  {
    title: "Web & SaaS Development",
    description: "Modern web applications and Software-as-a-Service products built for scale.",
    icon: Globe,
    image: "/assets/web-saas.png",
  },
];

const trustCounters = [
  { value: 15, suffix: "+", label: "Projects Delivered" },
  { value: 100, suffix: "%", label: "Client Satisfaction Rate" },
  { value: 10, suffix: "+", label: "Years Combined Expertise" },
  { value: 5, suffix: "+", label: "Enterprise AI Solutions" },
];

const whyChooseUs = [
  {
    icon: Shield,
    title: "Enterprise-Grade Standards",
    description: "Professional engineering practices that meet enterprise quality requirements"
  },
  {
    icon: BarChart3,
    title: "Data-Driven Decisions",
    description: "Analytics and insights that power strategic business decisions"
  },
  {
    icon: Zap,
    title: "AI-Powered Automation",
    description: "Intelligent workflows that save time and eliminate manual tasks"
  },
  {
    icon: TrendingUp,
    title: "Scalable Technology",
    description: "Architecture designed to grow with your business needs"
  },
  {
    icon: Users,
    title: "Long-Term Partnership",
    description: "Committed to your success beyond project delivery"
  },
];

const portfolioProjects = [
  {
    title: "Predictive Sales Forecast Dashboard",
    description: "Helped retail client increase forecast accuracy by 40%, reducing inventory costs and improving cash flow through AI-powered predictive analytics",
    industry: "Retail",
    technologies: ["Python", "TensorFlow", "React", "FastAPI"],
    image: "/assets/portfolio-sales.png",
    impact: "40% accuracy increase"
  },
  {
    title: "AI Automation for Client Operations",
    description: "Automated 500+ manual tasks monthly for enterprise client, saving 200+ hours and reducing operational overhead by 60%",
    industry: "Enterprise Operations",
    technologies: ["Python", "Machine Learning", "API Integration"],
    image: "/assets/portfolio-automation.png",
    impact: "200+ hours saved monthly"
  },
  {
    title: "Data Pipeline Architecture",
    description: "Built scalable data infrastructure processing 10M+ daily transactions, enabling real-time business intelligence and decision-making",
    industry: "Retail Technology",
    technologies: ["Python", "Cloud Architecture", "Data Engineering"],
    image: "/assets/portfolio-pipeline.png",
    impact: "10M+ transactions daily"
  },
  {
    title: "Custom ML Model Development",
    description: "Developed custom machine learning model achieving 95% accuracy, helping client reduce fraud detection time from hours to seconds",
    industry: "Fintech",
    technologies: ["Python", "Scikit-learn", "TensorFlow", "FastAPI"],
    image: "/assets/portfolio-ml.png",
    impact: "95% accuracy rate"
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('/assets/hero-background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        
        <div className="container relative z-10 mx-auto px-4 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient-blue-violet">
              Building Intelligent Software
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              That Drives Your Business Forward
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              We help startups, SMEs, and enterprises accelerate growth using scalable software, 
              data science, AI automation, and actionable insights. We build AI systems that save time, 
              cut costs, and scale businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="neon-glow-blue text-lg px-8" asChild>
                <a href="#book-demo">Book a Demo</a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" asChild>
                <Link to="/contact">Talk to Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustCounters.map((counter, index) => (
              <GlassCard key={index} className="text-center" glow="blue">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter end={counter.value} suffix={counter.suffix} />
                </div>
                <p className="text-muted-foreground">{counter.label}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive AI and software development solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              return (
                <GlassCard key={index}>
                  <div className="mb-4">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <Link 
                    to="/services" 
                    className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-2"
                  >
                    Learn More 
                    <span>→</span>
                  </Link>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background/50 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Why BitFusion Labs?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine technical excellence with business-first thinking
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.slice(0, 3).map((item, index) => {
              const Icon = item.icon;
              return (
                <GlassCard key={index}>
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
            {whyChooseUs.slice(3).map((item, index) => {
              const Icon = item.icon;
              return (
                <GlassCard key={index}>
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Portfolio & Case Studies
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real results from real projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {portfolioProjects.map((project, index) => (
              <GlassCard key={index} glow="violet">
                <div className="mb-4 rounded-lg overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm mb-3">
                  {project.industry}
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <span className="text-green-500 font-semibold">{project.impact}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4">
          <GlassCard className="text-center max-w-3xl mx-auto" glow="blue">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help you achieve your goals
            </p>
            <Button size="lg" className="neon-glow-blue text-lg px-8" asChild>
              <Link to="/contact">Schedule a Consultation</Link>
            </Button>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
