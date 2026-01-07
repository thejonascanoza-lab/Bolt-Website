import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Share2, 
  ArrowRight,
  CheckCircle2,
  Users,
  Globe
} from 'lucide-react';

const CapturePage = () => {
  const features = [
    {
      icon: Share2,
      title: 'Social Media Management',
      description: 'Schedule posts, track engagement, and manage all your social media accounts from one dashboard. Never miss an opportunity to connect with potential clients.',
      benefits: ['Multi-platform scheduling', 'Engagement tracking', 'Content calendar', 'Analytics dashboard'],
    },
    {
      icon: MessageSquare,
      title: 'Website Chat Widget',
      description: 'Engage visitors in real-time with our intelligent chat widget. Capture leads 24/7 and never let a potential customer slip away.',
      benefits: ['AI-powered responses', 'Lead qualification', 'Chat transcripts', 'Mobile notifications'],
    },
    {
      icon: FileText,
      title: 'Forms & Surveys',
      description: 'Create beautiful, high-converting forms and surveys. Collect valuable information and automatically add leads to your pipeline.',
      benefits: ['Drag-and-drop builder', 'Conditional logic', 'Auto-fill support', 'Integration ready'],
    },
    {
      icon: Calendar,
      title: 'Online Appointment Booking',
      description: 'Let clients book appointments 24/7 with automated reminders. Sync with your calendar and reduce no-shows by up to 70%.',
      benefits: ['Calendar sync', 'Automated reminders', 'Buffer times', 'Team scheduling'],
    },
  ];

  const stats = [
    { value: '300%', label: 'Average increase in leads' },
    { value: '24/7', label: 'Lead capture capability' },
    { value: '50%', label: 'Reduction in manual work' },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-primary/10 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Target className="text-primary" size={18} />
                <span className="text-sm text-muted-foreground">Step 1 of 3</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="gradient-text">Capture</span> Every Lead
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Stop losing potential sales because you aren't capturing your leads. 
                Now that people know about you, let's capture those leads so we can convert them to customers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="hero" size="lg">
                  Start Capturing Leads
                  <ArrowRight size={18} />
                </Button>
                <Button variant="glass" size="lg">
                  Watch Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="glass rounded-2xl p-6 glow">
                <div className="space-y-4">
                  {[
                    { icon: Users, text: 'New lead from website chat', time: 'Just now' },
                    { icon: Calendar, text: 'Appointment booked', time: '2 min ago' },
                    { icon: FileText, text: 'Form submission received', time: '5 min ago' },
                    { icon: Globe, text: 'Social mention detected', time: '12 min ago' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                        <item.icon className="text-primary" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-foreground">{item.text}</div>
                        <div className="text-xs text-muted-foreground">{item.time}</div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful <span className="gradient-text">Capture Tools</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to capture leads from multiple channels and grow your business.
            </p>
          </div>

          <div className="space-y-16">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                    <feature.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6">{feature.description}</p>
                  <ul className="space-y-3">
                    {feature.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3 text-sm">
                        <CheckCircle2 className="text-primary" size={18} />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`glass rounded-2xl p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-video bg-secondary/50 rounded-xl flex items-center justify-center">
                    <feature.icon className="text-primary/30" size={80} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Capture More Leads?</h2>
            <p className="text-muted-foreground mb-8">
              Start your 14-day free trial and see how WeLevel can transform your lead generation.
            </p>
            <Button variant="hero" size="xl">
              Start Free Trial
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CapturePage;
