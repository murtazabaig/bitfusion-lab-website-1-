import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, Target, TrendingUp, Shield, Sparkles, Linkedin, ExternalLink } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Enterprise-grade standards in every project we deliver"
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Pushing boundaries with AI and emerging technologies"
  },
  {
    icon: Shield,
    title: "Transparency",
    description: "Clear communication and honest partnerships"
  },
  {
    icon: Target,
    title: "Impact",
    description: "Focus on measurable business outcomes and ROI"
  },
  {
    icon: TrendingUp,
    title: "Growth",
    description: "Building long-term relationships that scale"
  },
];

const teamExpertise = [
  "10+ Years Combined Experience",
  "Enterprise AI & ML Projects",
  "Data Science & Analytics",
  "Custom Software Development",
  "Full-Stack Engineering",
  "Cloud Architecture & DevOps",
];

export default function AboutPage() {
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
              About BitFusion Labs
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Building the future of intelligent business software
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <GlassCard className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                BitFusion Labs was founded with a vision to bridge the gap between cutting-edge AI 
                technology and practical business solutions. We recognized that many businesses struggle 
                to leverage data and automation effectively. Our mission is to democratize access to 
                enterprise-grade AI and data science solutions, making them accessible and practical for 
                startups, SMEs, and growing enterprises.
              </p>
              <p>
                We combine deep technical expertise in AI, machine learning, and software engineering 
                with a business-first approach. Our team doesn't just build software—we architect 
                solutions that solve real problems, drive measurable results, and scale with your business.
              </p>
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <GlassCard className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-secondary/10">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-lg text-foreground">
              To empower businesses across Pakistan and globally with intelligent software solutions 
              that drive efficiency, reduce costs, and accelerate growth through AI, data science, 
              and custom automation.
            </p>
          </GlassCard>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <GlassCard key={index}>
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Meet Our Founders
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Technical excellence meets strategic vision
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <GlassCard glow="blue">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold">
                  M
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Murtaza</h3>
                  <p className="text-primary">Co-Founder & Technical Lead</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Murtaza leads technical architecture and AI development at BitFusion Labs. With deep 
                expertise in machine learning, backend systems, and data engineering, he architects 
                scalable solutions that turn complex business challenges into automated, intelligent 
                systems. His focus is on building production-grade AI that delivers measurable business value.
              </p>
              <div className="mb-4">
                <p className="text-sm font-semibold text-foreground mb-2">Expertise:</p>
                <p className="text-sm text-muted-foreground">
                  AI, Machine Learning, Backend Systems, Architecture, Data Science
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="sm" asChild>
                  <a 
                    href="https://www.linkedin.com/in/murtaza-baig101" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Linkedin size={16} />
                    LinkedIn
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a 
                    href="https://murtazabaig.vercel.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Portfolio
                  </a>
                </Button>
              </div>
            </GlassCard>

            <GlassCard glow="violet">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-2xl font-bold">
                  H
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Hamza</h3>
                  <p className="text-secondary">Co-Founder & Strategy Lead</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Hamza drives business strategy and product vision at BitFusion Labs. He translates 
                client needs into actionable technical roadmaps, ensuring every solution delivers 
                tangible ROI. His focus is on building partnerships that create long-term value and 
                sustainable growth for both clients and the company.
              </p>
              <div className="mb-4">
                <p className="text-sm font-semibold text-foreground mb-2">Expertise:</p>
                <p className="text-sm text-muted-foreground">
                  Business Strategy, Product Vision, Client Solutions
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <GlassCard className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Team Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {teamExpertise.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4">
          <GlassCard className="text-center max-w-3xl mx-auto" glow="blue">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Let's Build Something Great Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Ready to transform your business with AI and intelligent software?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="neon-glow-blue" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/services">View Our Services</Link>
              </Button>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
