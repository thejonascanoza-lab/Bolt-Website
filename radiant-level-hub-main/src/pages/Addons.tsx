import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  Phone, 
  Mail, 
  MessageSquare, 
  Globe,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const AddonsPage = () => {
  const addons = [
    {
      name: 'Additional Phone Numbers',
      description: 'Add extra local or toll-free phone numbers to your account.',
      price: '$15',
      unit: '/number/month',
      features: ['Local & toll-free options', 'Call forwarding', 'Voicemail', 'Call recording'],
      icon: Phone,
    },
    {
      name: 'SMS Credits Pack',
      description: 'Additional SMS credits for your marketing campaigns.',
      price: '$25',
      unit: '/1000 credits',
      features: ['Never expires', 'MMS support', 'Short code access', 'Delivery reports'],
      icon: MessageSquare,
    },
    {
      name: 'Email Sending Pack',
      description: 'Increase your monthly email sending limit.',
      price: '$20',
      unit: '/10,000 emails',
      features: ['High deliverability', 'Custom domains', 'Dedicated IP option', 'Analytics'],
      icon: Mail,
    },
    {
      name: 'Additional Users',
      description: 'Add more team members to your account.',
      price: '$29',
      unit: '/user/month',
      features: ['Role-based access', 'Activity tracking', 'Team assignments', 'Collaboration tools'],
      icon: Plus,
    },
    {
      name: 'White Label',
      description: 'Remove WeLevel branding and use your own.',
      price: '$199',
      unit: '/month',
      features: ['Custom domain', 'Custom branding', 'Custom emails', 'Client portals'],
      icon: Globe,
    },
    {
      name: 'Priority Support',
      description: 'Get faster response times and dedicated support.',
      price: '$99',
      unit: '/month',
      features: ['1-hour response time', 'Phone support', 'Dedicated rep', 'Training sessions'],
      icon: MessageSquare,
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
            <span className="inline-block text-primary font-semibold text-sm tracking-wider uppercase mb-4">
              Add-ons
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Extend Your <span className="gradient-text">Platform</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Enhance your WeLevel experience with powerful add-ons. 
              Scale your usage and unlock additional features as you grow.
            </p>
          </div>
        </div>
      </section>

      {/* Add-ons Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {addons.map((addon) => (
              <div
                key={addon.name}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <addon.icon className="text-primary" size={24} />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-2">{addon.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{addon.description}</p>
                
                <div className="mb-6">
                  <span className="text-3xl font-bold text-foreground">{addon.price}</span>
                  <span className="text-muted-foreground text-sm">{addon.unit}</span>
                </div>

                <ul className="space-y-2 mb-6 flex-1">
                  {addon.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="text-primary flex-shrink-0" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant="outline" className="w-full">
                  Add to Plan
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
            <p className="text-muted-foreground mb-8">
              Contact our sales team to discuss custom add-ons and enterprise solutions 
              tailored to your specific needs.
            </p>
            <Button variant="hero" size="xl">
              Contact Sales
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AddonsPage;
