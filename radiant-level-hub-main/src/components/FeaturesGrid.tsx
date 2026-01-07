import { 
  Calendar, 
  MessageCircle, 
  Mail, 
  Phone, 
  BarChart3, 
  CreditCard,
  Users,
  Zap,
  Shield
} from 'lucide-react';

const FeaturesGrid = () => {
  const features = [
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Let clients book appointments 24/7 with automated reminders and calendar sync.',
    },
    {
      icon: MessageCircle,
      title: 'Live Chat Widget',
      description: 'Engage visitors in real-time with AI-powered chat that converts.',
    },
    {
      icon: Mail,
      title: 'Email Automation',
      description: 'Send personalized campaigns that nurture leads while you sleep.',
    },
    {
      icon: Phone,
      title: 'Phone System',
      description: 'Built-in VoIP with call tracking, recording, and power dialer.',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track every metric that matters with beautiful visual reports.',
    },
    {
      icon: CreditCard,
      title: 'Easy Payments',
      description: 'Accept payments, send invoices, and manage subscriptions seamlessly.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Assign leads, share notes, and keep your entire team aligned.',
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Automate repetitive tasks and focus on what matters most.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade encryption and compliance you can trust.',
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-wider uppercase mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Everything You Need to{' '}
            <span className="gradient-text">Scale</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Powerful tools designed to help you capture more leads, nurture relationships, and close deals faster.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
