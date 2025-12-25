import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

const categories = [
  "AI & Machine Learning",
  "Data Science",
  "Software Development",
  "Automation & Workflows",
  "Startup Technology",
  "Business Intelligence"
];

const blogPosts = [
  {
    title: "How AI Automation Saved Our Client 200+ Hours Per Month",
    excerpt: "A deep dive into how we implemented intelligent automation for an enterprise client, dramatically reducing manual work and operational costs.",
    category: "AI & Machine Learning",
    readTime: "8 min read",
    image: "/assets/ai-automation.png"
  },
  {
    title: "Building Scalable Data Pipelines: A Technical Guide",
    excerpt: "Learn the architecture and best practices for building data pipelines that handle millions of transactions daily.",
    category: "Data Science",
    readTime: "12 min read",
    image: "/assets/portfolio-pipeline.png"
  },
  {
    title: "The ROI of Predictive Analytics: Real Numbers from Real Projects",
    excerpt: "How predictive analytics delivered measurable business value for our retail clients, with concrete ROI metrics.",
    category: "Business Intelligence",
    readTime: "10 min read",
    image: "/assets/portfolio-sales.png"
  },
  {
    title: "From Spreadsheets to Dashboards: Modernizing Business Intelligence",
    excerpt: "Why modern businesses need real-time dashboards instead of static spreadsheets for decision-making.",
    category: "Business Intelligence",
    readTime: "7 min read",
    image: "/assets/dashboard-analytics.png"
  },
  {
    title: "Why Pakistani Startups Need Custom Software, Not Off-the-Shelf Solutions",
    excerpt: "Exploring why custom software development gives Pakistani startups a competitive edge in their markets.",
    category: "Startup Technology",
    readTime: "9 min read",
    image: "/assets/custom-software.png"
  },
  {
    title: "Machine Learning Model Development: From Concept to Production",
    excerpt: "A comprehensive guide to taking ML models from initial development through production deployment.",
    category: "AI & Machine Learning",
    readTime: "15 min read",
    image: "/assets/machine-learning.png"
  },
  {
    title: "ERP Customization: When Odoo Is Better Than Custom Build",
    excerpt: "Understanding when to customize an existing ERP system versus building from scratch.",
    category: "Software Development",
    readTime: "8 min read",
    image: "/assets/erp-customization.png"
  },
  {
    title: "API-First Architecture: Building for Scale from Day One",
    excerpt: "Why modern applications should be built with an API-first approach for long-term scalability.",
    category: "Software Development",
    readTime: "11 min read",
    image: "/assets/backend-api.png"
  }
];

export default function BlogPage() {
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
              Blog & Insights
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Technical insights, case studies, and thought leadership on AI, data science, and software development
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant="outline"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="h-full flex flex-col">
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 text-muted-foreground text-xs">
                      <Clock size={12} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <Button variant="ghost" className="w-full justify-start px-0">
                    Read More →
                  </Button>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-background to-background/50">
        <div className="container mx-auto px-4">
          <GlassCard className="text-center max-w-3xl mx-auto" glow="blue">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get the latest insights on AI, data science, and software development delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-background border border-border text-foreground"
              />
              <Button className="neon-glow-blue">Subscribe</Button>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
