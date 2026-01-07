import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: 97,
      description: 'Perfect for small businesses just getting started.',
      features: [
        'Up to 1,000 contacts',
        'Email & SMS marketing',
        'Basic automation',
        'Calendar booking',
        'Chat widget',
        'Email support',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: 297,
      description: 'For growing businesses that need more power.',
      features: [
        'Up to 10,000 contacts',
        'Advanced automation',
        'CRM & pipeline',
        'Phone system',
        'Invoicing & payments',
        'Priority support',
        'API access',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 497,
      description: 'For large teams with advanced needs.',
      features: [
        'Unlimited contacts',
        'White-label options',
        'Custom integrations',
        'Dedicated account manager',
        'SLA guarantee',
        'Advanced analytics',
        'Team training',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-wider uppercase mb-4">
            Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Simple,{' '}
            <span className="gradient-text">Transparent</span>{' '}
            Pricing
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Choose the perfect plan for your business. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl transition-all duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? 'glass border-primary/50 scale-105 z-10 shadow-[0_0_60px_hsl(187_100%_42%_/_0.2)]'
                  : 'glass'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-accent rounded-full text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}

              <div className="p-8">
                <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>

                <Button
                  variant={plan.popular ? 'hero' : 'outline'}
                  className="w-full mb-8"
                >
                  Start Free Trial
                </Button>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="text-primary flex-shrink-0" size={18} />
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

export default Pricing;
