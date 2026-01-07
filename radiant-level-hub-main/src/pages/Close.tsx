import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  CreditCard, 
  Star, 
  BarChart3,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  Users,
  Trophy
} from 'lucide-react';

const ClosePage = () => {
  const features = [
    {
      icon: Users,
      title: 'CRM & Sales Pipeline',
      description: 'Know exactly where each potential client is in the buying process. Drag-and-drop pipeline management that keeps your team aligned.',
      benefits: ['Visual pipeline view', 'Deal tracking', 'Custom stages', 'Team assignments'],
    },
    {
      icon: CreditCard,
      title: 'Invoicing & Payments',
      description: 'When they are ready to buy, collect their payment right through the CRM. Send professional invoices and get paid faster.',
      benefits: ['One-click invoices', 'Payment links', 'Recurring billing', 'Payment tracking'],
    },
    {
      icon: Star,
      title: 'Review & Reputation Management',
      description: 'Build trust with potential clients by showcasing your reviews. Automate review requests and manage your online reputation.',
      benefits: ['Review requests', 'Multi-platform sync', 'Review widgets', 'Sentiment analysis'],
    },
    {
      icon: BarChart3,
      title: 'Reporting & Analytics',
      description: 'Track every metric that matters with beautiful visual reports. Make data-driven decisions to grow your business faster.',
      benefits: ['Real-time dashboards', 'Custom reports', 'ROI tracking', 'Team performance'],
    },
  ];

  const stats = [
    { value: '40%', label: 'Increase in close rate' },
    { value: '$2.5M', label: 'Revenue tracked' },
    { value: '3x', label: 'Faster deal cycles' },
  ];

  const pipelineStages = [
    { name: 'Lead', count: 45, value: '$125K', color: 'from-blue-500 to-blue-400' },
    { name: 'Qualified', count: 28, value: '$89K', color: 'from-cyan-500 to-cyan-400' },
    { name: 'Proposal', count: 15, value: '$67K', color: 'from-primary to-accent' },
    { name: 'Negotiation', count: 8, value: '$42K', color: 'from-green-500 to-green-400' },
    { name: 'Closed Won', count: 12, value: '$156K', color: 'from-emerald-500 to-emerald-400' },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-green-500/10 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <TrendingUp className="text-green-500" size={18} />
                <span className="text-sm text-muted-foreground">Step 3 of 3</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="gradient-text">Close</span> More Deals
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Get the power to close more deals. You'll know exactly where each potential client is 
                in the buying process, so you can focus on the ones that are closest to closing.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="hero" size="lg">
                  Start Closing Deals
                  <ArrowRight size={18} />
                </Button>
                <Button variant="glass" size="lg">
                  Watch Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="glass rounded-2xl p-6 glow">
                <div className="mb-4 pb-4 border-b border-border flex items-center justify-between">
                  <h4 className="font-semibold text-sm">Sales Pipeline</h4>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="space-y-3">
                  {pipelineStages.map((stage) => (
                    <div key={stage.name} className="flex items-center gap-3">
                      <div className="w-24 text-xs text-muted-foreground">{stage.name}</div>
                      <div className="flex-1 h-8 bg-secondary/30 rounded-lg overflow-hidden relative">
                        <div 
                          className={`h-full bg-gradient-to-r ${stage.color} rounded-lg flex items-center justify-end px-2`}
                          style={{ width: `${(stage.count / 45) * 100}%` }}
                        >
                          <span className="text-xs font-medium text-primary-foreground">{stage.count}</span>
                        </div>
                      </div>
                      <div className="w-16 text-xs text-right font-medium text-foreground">{stage.value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Pipeline Value</span>
                  <span className="text-lg font-bold gradient-text">$479K</span>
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
              Powerful <span className="gradient-text">Closing Tools</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to close deals faster and grow your revenue.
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
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center mb-6">
                    <feature.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6">{feature.description}</p>
                  <ul className="space-y-3">
                    {feature.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3 text-sm">
                        <CheckCircle2 className="text-green-500" size={18} />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`glass rounded-2xl p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-video bg-secondary/50 rounded-xl flex items-center justify-center">
                    <feature.icon className="text-green-500/30" size={80} />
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
            <h2 className="text-3xl font-bold mb-4">Ready to Close More Deals?</h2>
            <p className="text-muted-foreground mb-8">
              Start your 14-day free trial and see how WeLevel can boost your sales.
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

export default ClosePage;
