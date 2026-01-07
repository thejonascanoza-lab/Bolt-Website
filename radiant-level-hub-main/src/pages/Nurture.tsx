import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  Mail, 
  Phone, 
  Inbox, 
  Zap,
  ArrowRight,
  CheckCircle2,
  Clock,
  Send,
  Bell
} from 'lucide-react';

const NurturePage = () => {
  const features = [
    {
      icon: Zap,
      title: 'Automated Nurture Sequences',
      description: 'Set up automated follow-up sequences that engage leads at the perfect time. Turn cold leads into warm prospects without lifting a finger.',
      benefits: ['Visual workflow builder', 'Trigger-based automation', 'A/B testing', 'Performance analytics'],
    },
    {
      icon: Mail,
      title: 'Email & SMS Marketing',
      description: 'Reach your audience through their preferred channel. Send personalized emails and SMS messages that drive engagement and conversions.',
      benefits: ['Email templates', 'SMS campaigns', 'Personalization tokens', 'Delivery optimization'],
    },
    {
      icon: Phone,
      title: 'Phone System & AutoDialer',
      description: 'Built-in VoIP with call tracking, recording, and power dialer. Make more calls in less time and never miss an important conversation.',
      benefits: ['Power dialer', 'Call recording', 'Voicemail drops', 'Call analytics'],
    },
    {
      icon: Inbox,
      title: 'All-in-One Inbox',
      description: 'Manage all your conversations from one place. Email, SMS, social media, and web chat—all in a unified inbox.',
      benefits: ['Unified messaging', 'Quick replies', 'Team assignments', 'Conversation history'],
    },
    {
      icon: Bell,
      title: 'Task Automation',
      description: 'Automate repetitive tasks and focus on what matters most. Set triggers and actions to streamline your workflow.',
      benefits: ['Task triggers', 'Action sequences', 'Team notifications', 'Due date reminders'],
    },
  ];

  const stats = [
    { value: '5 min', label: 'Average response time' },
    { value: '85%', label: 'Open rate increase' },
    { value: '20hrs', label: 'Saved per week' },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background" />
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full bg-accent/10 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <MessageSquare className="text-accent" size={18} />
                <span className="text-sm text-muted-foreground">Step 2 of 3</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="gradient-text">Nurture</span> Your Leads
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Easily reach your customers wherever they are: social media, email, text, voicemail, chat. 
                Follow up with new leads in under 5 minutes with automatic messaging.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="hero" size="lg">
                  Start Nurturing Leads
                  <ArrowRight size={18} />
                </Button>
                <Button variant="glass" size="lg">
                  Watch Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="glass rounded-2xl p-6 glow">
                <div className="mb-4 pb-4 border-b border-border">
                  <h4 className="font-semibold text-sm mb-2">Automated Sequence Active</h4>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Running for 847 contacts</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { icon: Clock, text: 'Day 1: Welcome email sent', status: 'completed' },
                    { icon: Send, text: 'Day 3: Follow-up SMS sent', status: 'completed' },
                    { icon: Mail, text: 'Day 5: Value email sent', status: 'completed' },
                    { icon: Phone, text: 'Day 7: Call scheduled', status: 'pending' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        item.status === 'completed' ? 'bg-green-500/20' : 'bg-primary/20'
                      }`}>
                        <item.icon className={item.status === 'completed' ? 'text-green-500' : 'text-primary'} size={16} />
                      </div>
                      <span className="text-sm text-muted-foreground flex-1">{item.text}</span>
                      {item.status === 'completed' && (
                        <CheckCircle2 className="text-green-500" size={16} />
                      )}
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
              Powerful <span className="gradient-text">Nurture Tools</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to engage leads and keep them moving through your pipeline.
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
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-blue-400 flex items-center justify-center mb-6">
                    <feature.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6">{feature.description}</p>
                  <ul className="space-y-3">
                    {feature.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3 text-sm">
                        <CheckCircle2 className="text-accent" size={18} />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`glass rounded-2xl p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-video bg-secondary/50 rounded-xl flex items-center justify-center">
                    <feature.icon className="text-accent/30" size={80} />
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
            <h2 className="text-3xl font-bold mb-4">Ready to Nurture More Leads?</h2>
            <p className="text-muted-foreground mb-8">
              Start your 14-day free trial and see how automation can transform your follow-up process.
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

export default NurturePage;
