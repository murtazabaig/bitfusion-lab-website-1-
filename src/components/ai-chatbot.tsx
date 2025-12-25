import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const initialMessages: Message[] = [
  {
    role: "assistant",
    content: "Hello! I'm here to help you learn about BitFusion Labs' AI and software development services. What business challenge are you looking to solve?"
  }
];

const quickReplies = [
  "Tell me about your services",
  "How can AI help my business?",
  "What industries do you serve?",
  "Schedule a consultation"
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    
    if (lower.includes("service") || lower.includes("what do you do")) {
      return "We specialize in AI Automation, Data Science, Machine Learning, Custom Software Development, ERP Customization, Backend APIs, and Web/SaaS Development. Which area interests you most?";
    }
    
    if (lower.includes("ai") || lower.includes("automat") || lower.includes("help my business")) {
      return "AI can help your business by automating repetitive tasks, reducing operational costs by up to 60%, improving decision-making through data analytics, and scaling operations without proportional resource increases. We've helped clients save 200+ hours monthly. What's your biggest operational challenge?";
    }
    
    if (lower.includes("industry") || lower.includes("industries")) {
      return "We serve startups, SMEs, and enterprises across various industries including Retail, Fintech, E-commerce, Healthcare, Manufacturing, and Operations Management. We've delivered successful projects in each of these sectors.";
    }
    
    if (lower.includes("price") || lower.includes("cost") || lower.includes("budget")) {
      return "Our pricing is tailored to each project's scope and requirements. We offer flexible engagement models. I'd recommend scheduling a free consultation to discuss your specific needs and get an accurate quote. Would you like to book a call?";
    }
    
    if (lower.includes("schedule") || lower.includes("consultation") || lower.includes("meeting") || lower.includes("call") || lower.includes("demo")) {
      return "Great! You can schedule a free 30-minute consultation with our team. We'll discuss your requirements and explore how we can help. Click the 'Book a Demo' button or visit our Contact page to choose a convenient time.";
    }
    
    if (lower.includes("pakistan") || lower.includes("location")) {
      return "Yes, we're based in Pakistan and serve clients both locally and internationally. We combine local expertise with global standards to deliver enterprise-grade solutions.";
    }
    
    if (lower.includes("experience") || lower.includes("portfolio") || lower.includes("projects")) {
      return "We have 10+ years of combined team expertise and have delivered 15+ successful projects. Our case studies include AI automation systems saving 200+ hours monthly, ML models with 95% accuracy, and data pipelines processing 10M+ daily transactions. Check our Portfolio section for detailed case studies!";
    }
    
    if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
      return "Hello! How can I help you today? Feel free to ask about our services, pricing, or schedule a consultation.";
    }

    if (lower.includes("thank")) {
      return "You're welcome! If you have any other questions or would like to discuss your project, feel free to ask or schedule a consultation with our team.";
    }
    
    return "That's a great question! For detailed information about this topic, I'd recommend scheduling a consultation with our team. They can provide personalized insights based on your specific needs. Would you like to book a call?";
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = { role: "user", content: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(inputValue);
      const assistantMessage: Message = { role: "assistant", content: response };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    setInputValue(reply);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 z-50 w-96 max-w-[calc(100vw-2rem)] h-[600px] max-h-[calc(100vh-8rem)]"
          >
            <div className="glass-morphism rounded-2xl shadow-2xl h-full flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">BitFusion Labs AI</div>
                    <div className="text-xs text-muted-foreground">Online</div>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted px-4 py-2 rounded-2xl">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {messages.length === 1 && (
                <div className="px-4 pb-2">
                  <div className="flex flex-wrap gap-2">
                    {quickReplies.map((reply, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickReply(reply)}
                        className="px-3 py-1 text-xs rounded-full bg-muted hover:bg-muted/80 text-foreground transition-colors"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 border-t border-white/10">
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button onClick={handleSend} className="neon-glow-blue">
                    <Send size={18} />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary neon-glow-blue flex items-center justify-center shadow-2xl"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </motion.button>
    </>
  );
}
