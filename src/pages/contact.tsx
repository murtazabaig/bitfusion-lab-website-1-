import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock, Calendar } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      
      if (response.ok) {
        setFormState("success");
        form.reset();
        setTimeout(() => setFormState("idle"), 5000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormState("idle");
    }
  };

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
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Whether you're a startup looking to build your first AI solution, an SME seeking to automate operations, 
              or an enterprise exploring data science capabilities—we're here to help
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <GlassCard>
              <h2 className="text-3xl font-bold text-foreground mb-6">Send Us a Message</h2>
              
              {formState === "success" && (
                <div className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-500">
                  Thank you! We'll respond within 24 hours.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="hidden" 
                  name="access_key" 
                  value="YOUR_WEB3FORMS_ACCESS_KEY"
                />
                <input 
                  type="hidden" 
                  name="subject" 
                  value="New Contact Form Submission from BitFusion Labs"
                />
                
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Company
                  </label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell us about your project requirements..."
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full neon-glow-blue"
                  disabled={formState === "submitting"}
                >
                  {formState === "submitting" ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </GlassCard>

            <div className="space-y-6">
              <GlassCard>
                <h2 className="text-3xl font-bold text-foreground mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <div className="font-medium text-foreground">Email</div>
                      <a 
                        href="mailto:contact@bitfusionlabs.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        contact@bitfusionlabs.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <div className="font-medium text-foreground">Phone</div>
                      <div className="text-muted-foreground">+92 XXX XXXXXXX</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <div className="font-medium text-foreground">Location</div>
                      <div className="text-muted-foreground">Pakistan</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <div className="font-medium text-foreground">Business Hours</div>
                      <div className="text-muted-foreground">Monday - Friday<br />9:00 AM - 6:00 PM PKT</div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <div id="book-demo">
              <GlassCard glow="blue">
                <div className="flex items-start gap-4 mb-4">
                  <Calendar className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      Schedule a Free Consultation
                    </h3>
                    <p className="text-muted-foreground">
                      Let's discuss your project requirements and explore how we can help you achieve your goals
                    </p>
                  </div>
                </div>
                <Button 
                  size="lg" 
                  className="w-full neon-glow-blue"
                  asChild
                >
                  <a 
                    href="https://cal.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a Meeting
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-3">
                  30-minute free consultation • No commitment required
                </p>
              </GlassCard>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-12">
            <GlassCard className="text-center">
              <p className="text-muted-foreground">
                Our team responds to all inquiries within 24 hours and offers free initial consultations 
                to discuss your project requirements. We're committed to understanding your needs and 
                delivering solutions that drive real business value.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>
    </div>
  );
}
