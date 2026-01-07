import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

const menuItems = ['Dashboard', 'Contacts', 'Campaigns', 'Analytics', 'Settings'] as const;
type MenuItem = typeof menuItems[number];

const dashboardData: Record<MenuItem, { metrics: { label: string; value: string; change: string }[]; chartHeights: number[] }> = {
  Dashboard: {
    metrics: [
      { label: 'Total Leads', value: '2,847', change: '+12%' },
      { label: 'Conversions', value: '384', change: '+8%' },
      { label: 'Revenue', value: '$48.2K', change: '+23%' },
    ],
    chartHeights: [40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 68],
  },
  Contacts: {
    metrics: [
      { label: 'Total Contacts', value: '5,234', change: '+18%' },
      { label: 'New This Month', value: '428', change: '+15%' },
      { label: 'Active', value: '4,891', change: '+5%' },
    ],
    chartHeights: [55, 70, 60, 85, 75, 65, 80, 90, 72, 88, 78, 82],
  },
  Campaigns: {
    metrics: [
      { label: 'Active Campaigns', value: '12', change: '+3' },
      { label: 'Emails Sent', value: '45.2K', change: '+28%' },
      { label: 'Open Rate', value: '34.5%', change: '+4%' },
    ],
    chartHeights: [30, 45, 55, 70, 85, 95, 88, 75, 60, 50, 65, 80],
  },
  Analytics: {
    metrics: [
      { label: 'Page Views', value: '128K', change: '+32%' },
      { label: 'Bounce Rate', value: '24%', change: '-8%' },
      { label: 'Avg. Session', value: '4m 32s', change: '+12%' },
    ],
    chartHeights: [60, 75, 85, 70, 90, 80, 95, 88, 72, 68, 82, 78],
  },
  Settings: {
    metrics: [
      { label: 'Team Members', value: '24', change: '+2' },
      { label: 'Integrations', value: '8', change: '+1' },
      { label: 'Storage Used', value: '12.4GB', change: '+5%' },
    ],
    chartHeights: [50, 55, 60, 65, 70, 75, 80, 85, 80, 75, 70, 65],
  },
};

const Hero = () => {
  const [activeTab, setActiveTab] = useState<MenuItem>('Dashboard');
  const currentData = dashboardData[activeTab];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background - Light with blue circle accents */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Decorative circles with new branding */}
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute top-40 right-20 w-[400px] h-[400px] rounded-full bg-secondary/15" />
      <div className="absolute bottom-20 left-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-2xl" />
      <div className="absolute top-1/2 left-10 w-[200px] h-[200px] rounded-full bg-secondary/10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-secondary font-medium">All-in-one CRM Platform</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-slide-up text-foreground">
            Create{' '}
            <span className="gradient-text">Life Long</span>
            <br />
            Client Relationships
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Bolt helps you build long-lasting client relationships on autopilot. 
            Capture leads, nurture prospects, and close deals—all in one powerful platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button variant="hero" size="xl" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Book a Free Demo
              <ArrowRight className="ml-2" />
            </Button>
            <Button variant="outline" size="xl" className="border-secondary text-secondary hover:bg-secondary/10">
              <Play className="mr-2" size={18} />
              Watch Video
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {[
              { value: '10K+', label: 'Active Users' },
              { value: '95%', label: 'Client Retention' },
              { value: '2M+', label: 'Leads Captured' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Dashboard Preview */}
        <div className="mt-12 md:mt-16 relative max-w-5xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
          <div className="bg-card rounded-2xl p-1.5 md:p-2 shadow-xl border border-border">
            <div className="bg-card rounded-xl overflow-hidden">
              {/* Mock Dashboard Header */}
              <div className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 md:py-3 border-b border-border">
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-400" />
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-primary" />
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-400" />
                <div className="flex-1 flex justify-center">
                  <div className="bg-muted rounded-lg px-2 md:px-4 py-1 text-[10px] md:text-xs text-muted-foreground">
                    app.bolt.com
                  </div>
                </div>
              </div>
              {/* Mock Dashboard Content */}
              <div className="p-3 md:p-6 flex flex-col md:grid md:grid-cols-4 gap-3 md:gap-4 bg-muted/30">
                {/* Sidebar - horizontal on mobile */}
                <div className="flex md:flex-col md:col-span-1 gap-2 md:gap-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
                  {menuItems.map((item) => (
                    <button 
                      key={item}
                      onClick={() => setActiveTab(item)}
                      className={`py-1.5 md:py-2 px-2 md:px-3 rounded-lg text-xs md:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer text-left ${
                        activeTab === item 
                          ? 'bg-secondary text-secondary-foreground' 
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                {/* Main content */}
                <div className="md:col-span-3 space-y-3 md:space-y-4">
                  <div className="grid grid-cols-3 gap-2 md:gap-4">
                    {currentData.metrics.map((metric) => (
                      <div key={metric.label} className="bg-card rounded-lg md:rounded-xl p-2 md:p-4 shadow-sm border border-border transition-all duration-300">
                        <div className="text-[9px] md:text-xs text-muted-foreground mb-0.5 md:mb-1">{metric.label}</div>
                        <div className="text-sm md:text-xl font-bold text-foreground">{metric.value}</div>
                        <div className={`text-[9px] md:text-xs font-medium ${metric.change.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>
                          {metric.change}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-card rounded-lg md:rounded-xl p-2 md:p-4 h-20 md:h-32 flex items-end gap-1 md:gap-2 shadow-sm border border-border">
                    {currentData.chartHeights.map((height, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-secondary to-secondary/60 rounded-t transition-all duration-500"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;