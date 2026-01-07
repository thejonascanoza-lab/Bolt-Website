import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Gift,
  ArrowRight,
  CheckCircle2,
  Star
} from 'lucide-react';

const AffiliatePage = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: '30% Recurring Commission',
      description: 'Earn 30% of every payment your referrals make, for as long as they remain a customer.',
    },
    {
      icon: Users,
      title: 'No Referral Limits',
      description: 'Refer as many customers as you want. There\'s no cap on your earning potential.',
    },
    {
      icon: TrendingUp,
      title: 'Real-Time Tracking',
      description: 'Track your referrals, clicks, and earnings in real-time through your affiliate dashboard.',
    },
    {
      icon: Gift,
      title: 'Marketing Resources',
      description: 'Access banners, email templates, and promotional materials to help you succeed.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Sign Up',
      description: 'Create your free affiliate account in minutes.',
    },
    {
      number: '02',
      title: 'Share Your Link',
      description: 'Promote WeLevel using your unique referral link.',
    },
    {
      number: '03',
      title: 'Earn Commission',
      description: 'Get paid 30% recurring for every customer you refer.',
    },
  ];

  const testimonials = [
    {
      name: 'Alex Johnson',
      role: 'Marketing Consultant',
      text: 'I\'ve earned over $5,000/month just by recommending WeLevel to my clients. The product sells itself!',
      earnings: '$5,000+/mo',
    },
    {
      name: 'Rachel Kim',
      role: 'Business Coach',
      text: 'The recurring commission model is amazing. I made one referral a year ago and still get paid monthly.',
      earnings: '$3,200+/mo',
    },
    {
      name: 'David Martinez',
      role: 'Agency Owner',
      text: 'WeLevel\'s affiliate program has become a significant revenue stream for my agency.',
      earnings: '$8,500+/mo',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <DollarSign className="text-primary" size={18} />
              <span className="text-sm text-muted-foreground">Affiliate Program</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Earn <span className="gradient-text">30% Recurring</span> Commission
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Join the WeLevel affiliate program and earn passive income by recommending 
              the platform you love. Get paid for every customer you refer, every month.
            </p>
            <Button variant="hero" size="xl">
              Become an Affiliate
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: '30%', label: 'Commission Rate' },
              { value: '$500+', label: 'Avg Monthly Earnings' },
              { value: '1,000+', label: 'Active Affiliates' },
              { value: '$1M+', label: 'Paid to Affiliates' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Join Our <span className="gradient-text">Affiliate Program</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer one of the most competitive affiliate programs in the industry.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                  <benefit.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-1/2" />
                )}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-primary-foreground">{step.number}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Affiliate <span className="gradient-text">Success Stories</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="glass rounded-xl p-6">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-500 fill-yellow-500" size={16} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold gradient-text">{testimonial.earnings}</div>
                    <div className="text-xs text-muted-foreground">earnings</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
            <p className="text-muted-foreground mb-8">
              Join our affiliate program today and start earning 30% recurring commission 
              on every referral.
            </p>
            <Button variant="hero" size="xl">
              Sign Up Now
              <ArrowRight size={18} />
            </Button>
            <p className="mt-4 text-sm text-muted-foreground">
              Free to join • No minimum payout • Weekly payments
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AffiliatePage;
