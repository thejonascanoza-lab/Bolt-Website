import { Target, MessageSquare, TrendingUp, ArrowRight } from 'lucide-react';

const ProcessSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Capture',
      description: 'Stop losing potential sales. Capture leads through forms, chat widgets, and social media. Convert visitors into prospects automatically.',
      icon: Target,
      features: ['Social Media Management', 'Website Chat Widget', 'Forms & Surveys', 'Online Booking'],
      gradient: 'from-primary to-cyan-400',
    },
    {
      number: '02',
      title: 'Nurture',
      description: 'Reach customers everywhere—email, SMS, social media. Follow up with new leads in under 5 minutes with automatic messaging.',
      icon: MessageSquare,
      features: ['Automated Sequences', 'Email & SMS Marketing', 'Phone System', 'All-in-One Inbox'],
      gradient: 'from-accent to-blue-400',
    },
    {
      number: '03',
      title: 'Close',
      description: 'Get the power to close more deals. Know exactly where each prospect is in the buying process and collect payments directly.',
      icon: TrendingUp,
      features: ['CRM & Pipeline', 'Invoicing & Payments', 'Review Management', 'Analytics'],
      gradient: 'from-violet-500 to-purple-400',
    },
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-wider uppercase mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Your Path to{' '}
            <span className="gradient-text">Success</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Three simple steps to transform your business and build lasting client relationships.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-border to-transparent z-0">
                  <ArrowRight className="absolute -right-2 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                </div>
              )}

              <div className="glass rounded-2xl p-8 h-full transition-all duration-500 hover:border-primary/30 hover:-translate-y-2 group-hover:shadow-[0_20px_60px_hsl(187_100%_42%_/_0.1)]">
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-6xl font-bold bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent opacity-30`}>
                    {step.number}
                  </span>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}>
                    <step.icon className="text-primary-foreground" size={28} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {step.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {step.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.gradient}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
