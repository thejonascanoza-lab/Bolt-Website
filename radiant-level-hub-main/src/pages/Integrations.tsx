import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Search, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const IntegrationsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'CRM', 'Marketing', 'Payments', 'Calendar', 'Communication', 'Analytics'];

  const integrations = [
    { name: 'Google Calendar', category: 'Calendar', description: 'Sync appointments and events', popular: true },
    { name: 'Outlook', category: 'Calendar', description: 'Microsoft calendar integration', popular: true },
    { name: 'Stripe', category: 'Payments', description: 'Accept payments and subscriptions', popular: true },
    { name: 'PayPal', category: 'Payments', description: 'Online payment processing', popular: false },
    { name: 'Square', category: 'Payments', description: 'Point of sale payments', popular: false },
    { name: 'Zapier', category: 'Marketing', description: 'Connect 5000+ apps', popular: true },
    { name: 'Mailchimp', category: 'Marketing', description: 'Email marketing platform', popular: true },
    { name: 'Facebook', category: 'Marketing', description: 'Social media marketing', popular: true },
    { name: 'Instagram', category: 'Marketing', description: 'Social media management', popular: true },
    { name: 'Google Ads', category: 'Marketing', description: 'Ad campaign management', popular: false },
    { name: 'Twilio', category: 'Communication', description: 'SMS & voice APIs', popular: true },
    { name: 'Slack', category: 'Communication', description: 'Team communication', popular: true },
    { name: 'Zoom', category: 'Communication', description: 'Video conferencing', popular: true },
    { name: 'Google Analytics', category: 'Analytics', description: 'Website analytics', popular: true },
    { name: 'HubSpot', category: 'CRM', description: 'CRM data sync', popular: false },
    { name: 'Salesforce', category: 'CRM', description: 'Enterprise CRM sync', popular: false },
    { name: 'QuickBooks', category: 'Payments', description: 'Accounting software', popular: true },
    { name: 'Xero', category: 'Payments', description: 'Business accounting', popular: false },
    { name: 'WordPress', category: 'Marketing', description: 'Website integration', popular: true },
    { name: 'Shopify', category: 'Payments', description: 'E-commerce platform', popular: true },
  ];

  const filteredIntegrations = integrations.filter((int) => {
    const matchesSearch = int.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || int.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
              Integrations
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Connect Your <span className="gradient-text">Favorite Tools</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              WeLevel integrates with hundreds of apps and services you already use. 
              Streamline your workflow and automate your business.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search integrations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl glass border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 bg-card text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'glass hover:bg-secondary/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredIntegrations.map((integration) => (
              <div
                key={integration.name}
                className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">{integration.name[0]}</span>
                  </div>
                  {integration.popular && (
                    <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Popular</span>
                  )}
                </div>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {integration.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{integration.description}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 size={14} className="text-green-500" />
                  <span>Available on all plans</span>
                </div>
              </div>
            ))}
          </div>

          {filteredIntegrations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No integrations found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* Zapier Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Need a Custom Integration?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Connect WeLevel to thousands of other apps through Zapier, or use our API to build custom integrations.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button variant="hero">
                    Explore API
                    <ArrowRight size={18} />
                  </Button>
                  <Button variant="glass">
                    View Zapier
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {['Z', 'API', '+'].map((item, index) => (
                  <div key={index} className="aspect-square glass rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default IntegrationsPage;
