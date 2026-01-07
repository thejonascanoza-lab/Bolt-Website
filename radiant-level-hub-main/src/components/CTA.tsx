import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center glass rounded-3xl p-12 md:p-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-8">
            <Sparkles className="text-primary" size={18} />
            <span className="text-sm text-primary font-medium">Limited Time Offer</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to{' '}
            <span className="gradient-text">Level Up</span>{' '}
            Your Business?
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Join thousands of businesses that trust WeLevel to manage their client relationships. 
            Start your 14-day free trial today—no credit card required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl">
              Book Your Free Demo
              <ArrowRight className="ml-2" />
            </Button>
            <Button variant="glass" size="xl">
              View All Features
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            ✓ No credit card required &nbsp;&nbsp; ✓ 14-day free trial &nbsp;&nbsp; ✓ Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
