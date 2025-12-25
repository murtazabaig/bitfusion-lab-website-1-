import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, TrendingUp, Globe, Users, Sparkles } from "lucide-react";

const roadmapPhases = [
  {
    period: "2025-2026",
    title: "Foundation & Growth",
    icon: Target,
    goals: [
      "Establish BitFusion Labs as Pakistan's trusted AI automation partner",
      "Deliver 50+ successful projects across startups and SMEs",
      "Build core team of 15+ engineers and data scientists",
      "Develop proprietary AI frameworks and accelerators"
    ]
  },
  {
    period: "2027-2028",
    title: "Regional Expansion",
    icon: TrendingUp,
    goals: [
      "Expand operations to Middle East markets (UAE, Saudi Arabia)",
      "Partner with 10+ international startups and scale-ups",
      "Launch BitFusion AI Platform (low-code automation tools)",
      "Establish R&D center for cutting-edge AI research"
    ]
  },
  {
    period: "2029-2030",
    title: "Global Recognition",
    icon: Globe,
    goals: [
      "Open offices in Europe and North America",
      "Serve 20+ Fortune 500 enterprises",
      "Contribute to Pakistan's tech ecosystem through mentorship and investment",
      "Become top 3 AI-driven software house in South Asia"
    ]
  }
];

const corePillars = [
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Continuous investment in AI/ML research and emerging technologies"
  },
  {
    icon: Users,
    title: "Talent",
    description: "Build world-class engineering team and contribute to Pakistan's tech talent pool"
  },
  {
    icon: Target,
    title: "Impact",
    description: "Deliver measurable business outcomes for every client"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Establish BitFusion Labs as a globally recognized technology partner"
  },
  {
    icon: TrendingUp,
    title: "Ecosystem Growth",
    description: "Strengthen Pakistan's position in the global tech landscape"
  }
];

export default function Vision2030Page() {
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
              Vision 2030
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our journey to become one of Pakistan's leading AI-driven software houses
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <GlassCard className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-secondary/10">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Our Vision Statement</h2>
            <p className="text-lg text-foreground text-center">
              To become one of Pakistan's leading AI-driven software houses by 2030, recognized globally 
              for delivering enterprise-grade intelligent solutions that transform businesses.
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
              Strategic Roadmap
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our three-phase plan to achieve global recognition
            </p>
          </motion.div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {roadmapPhases.map((phase, index) => {
              const Icon = phase.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard glow={index === 0 ? "blue" : index === 1 ? "violet" : "none"}>
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-primary mb-1">{phase.period}</div>
                        <h3 className="text-2xl font-bold text-foreground mb-4">{phase.title}</h3>
                        <ul className="space-y-3">
                          {phase.goals.map((goal, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              <span className="text-muted-foreground">{goal}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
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
              Core Pillars
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The foundation of our strategic growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corePillars.slice(0, 3).map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <GlassCard key={index}>
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {pillar.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
            {corePillars.slice(3).map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <GlassCard key={index}>
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {pillar.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <GlassCard className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Why This Matters</h2>
            <p className="text-lg text-muted-foreground text-center">
              We're not just building a company—we're contributing to Pakistan's tech revolution. 
              By 2030, we aim to have created hundreds of jobs, trained thousands of engineers, and 
              proven that Pakistani tech companies can compete and excel on the global stage.
            </p>
          </GlassCard>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4">
          <GlassCard className="text-center max-w-3xl mx-auto" glow="blue">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Be Part of Our Journey
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you're looking to partner with us, join our team, or build the future together
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="neon-glow-blue" asChild>
                <Link to="/contact">Get in Touch</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
