import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Bot, 
  MessageSquare, 
  Calendar, 
  Mail,
  ArrowRight,
  CheckCircle2,
  Zap,
  Clock,
  TrendingUp,
  Users
} from 'lucide-react';

const AIEmployeePage = () => {
  const features = [
    {
      icon: MessageSquare,
      title: 'Intelligent Chat Responses',
      description: 'AI-powered chat that understands context and provides helpful responses 24/7.',
    },
    {
      icon: Calendar,
      title: 'Appointment Scheduling',
      description: 'Automatically schedules appointments based on availability and preferences.',
    },
    {
      icon: Mail,
      title: 'Email & SMS Follow-ups',
      description: 'Sends personalized follow-up messages to nurture leads automatically.',
    },
    {
      icon: Users,
      title: 'Lead Qualification',
      description: 'Qualifies leads by asking the right questions and scoring responses.',
    },
    {
      icon: Zap,
      title: 'Task Automation',
      description: 'Handles routine tasks like data entry, reminders, and notifications.',
    },
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Tracks engagement, conversion rates, and provides optimization insights.',
    },
  ];

  const useCases = [
    {
      title: 'Never Miss a Lead',
      description: 'AI Employee responds to website visitors instantly, even at 3 AM. Capture every opportunity.',
      stat: '24/7',
      statLabel: 'Availability',
    },
    {
      title: 'Instant Response Time',
      description: 'Studies show responding within 5 minutes increases conversion by 9x. AI Employee responds in seconds.',
      stat: '<5s',
      statLabel: 'Response Time',
    },
    {
      title: 'Scale Without Hiring',
      description: 'Handle thousands of conversations simultaneously without adding staff.',
      stat: '∞',
      statLabel: 'Conversations',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/10 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Bot className="text-primary" size={18} />
                <span className="text-sm text-muted-foreground">AI-Powered Assistant</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Meet Your <span className="gradient-text">AI Employee</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                An AI-powered assistant that works 24/7 to capture leads, answer questions, 
                schedule appointments, and nurture prospects—all without human intervention.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="hero" size="lg">
                  Get AI Employee
                  <ArrowRight size={18} />
                </Button>
                <Button variant="glass" size="lg">
                  Watch Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="glass rounded-2xl p-6 glow">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Bot className="text-primary-foreground" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">AI Employee</div>
                    <div className="text-xs text-green-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      Online
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-end">
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-sm px-4 py-2 max-w-[80%]">
                      <p className="text-sm">Hi! I'm interested in your marketing services.</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-2 max-w-[80%]">
                      <p className="text-sm text-foreground">
                        Great to hear from you! I'd love to learn more about your business. 
                        What industry are you in, and what are your main marketing goals?
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-sm px-4 py-2 max-w-[80%]">
                      <p className="text-sm">We're in real estate and want more leads.</p>
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-2 max-w-[80%]">
                      <p className="text-sm text-foreground">
                        Perfect! We've helped many real estate agencies increase leads by 300%. 
                        Would you like to schedule a demo to see how? I have availability tomorrow at 2 PM.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 bg-secondary/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground border-none focus:outline-none"
                  />
                  <Button variant="default" size="sm">Send</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase) => (
              <div key={useCase.title} className="text-center">
                <div className="text-5xl font-bold gradient-text mb-2">{useCase.stat}</div>
                <div className="text-sm text-muted-foreground mb-4">{useCase.statLabel}</div>
                <h3 className="font-semibold text-foreground mb-2">{useCase.title}</h3>
                <p className="text-sm text-muted-foreground">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What AI Employee <span className="gradient-text">Can Do</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A tireless assistant that handles the repetitive tasks so you can focus on closing deals.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Hire Your AI Employee?</h2>
            <p className="text-muted-foreground mb-8">
              Start your 14-day free trial and see how AI can transform your business.
            </p>
            <Button variant="hero" size="xl">
              Get Started Free
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AIEmployeePage;
