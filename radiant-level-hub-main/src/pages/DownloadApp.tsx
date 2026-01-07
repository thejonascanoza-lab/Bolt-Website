import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Smartphone, 
  Apple, 
  Play,
  Bell,
  MessageSquare,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Star
} from 'lucide-react';

const DownloadAppPage = () => {
  const features = [
    {
      icon: Bell,
      title: 'Real-Time Notifications',
      description: 'Get instant alerts for new leads, messages, and appointments.',
    },
    {
      icon: MessageSquare,
      title: 'Mobile Messaging',
      description: 'Respond to leads via SMS, email, or chat from anywhere.',
    },
    {
      icon: Calendar,
      title: 'Manage Appointments',
      description: 'View, schedule, and manage appointments on the go.',
    },
  ];

  const reviews = [
    { name: 'John D.', rating: 5, text: 'Game changer for managing leads on the go!' },
    { name: 'Sarah M.', rating: 5, text: 'Love the instant notifications. Never miss a lead.' },
    { name: 'Mike R.', rating: 5, text: 'Clean interface, works perfectly with desktop.' },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-background" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Smartphone className="text-primary" size={18} />
                <span className="text-sm text-muted-foreground">Mobile App</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                WeLevel in Your <span className="gradient-text">Pocket</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Stay connected to your business from anywhere. Manage leads, respond to messages, 
                and track your pipeline—all from your mobile device.
              </p>
              
              {/* App Store Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Button variant="glass" size="lg" className="gap-3">
                  <Apple size={24} />
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">Download on the</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </Button>
                <Button variant="glass" size="lg" className="gap-3">
                  <Play size={24} />
                  <div className="text-left">
                    <div className="text-xs text-muted-foreground">Get it on</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </Button>
              </div>

              {/* Ratings */}
              <div className="flex items-center gap-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-500 fill-yellow-500" size={16} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">4.9 rating • 10K+ downloads</span>
              </div>
            </div>
            
            {/* Phone Mockup */}
            <div className="relative flex justify-center">
              <div className="relative">
                <div className="w-[280px] h-[560px] glass rounded-[40px] p-3 glow">
                  <div className="w-full h-full bg-card rounded-[32px] overflow-hidden">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between px-6 py-3 bg-secondary/50">
                      <span className="text-xs text-muted-foreground">9:41</span>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-2 bg-muted-foreground/50 rounded-sm" />
                        <div className="w-4 h-2 bg-muted-foreground/50 rounded-sm" />
                        <div className="w-6 h-3 bg-green-500 rounded-sm" />
                      </div>
                    </div>
                    
                    {/* App Content */}
                    <div className="p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs text-muted-foreground">Good morning</div>
                          <div className="font-semibold">Dashboard</div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-secondary/50 rounded-xl p-3">
                          <div className="text-xs text-muted-foreground">New Leads</div>
                          <div className="text-xl font-bold text-primary">24</div>
                        </div>
                        <div className="bg-secondary/50 rounded-xl p-3">
                          <div className="text-xs text-muted-foreground">Messages</div>
                          <div className="text-xl font-bold text-foreground">12</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-xs text-muted-foreground mb-2">Recent Activity</div>
                        {['New lead captured', 'Appointment booked', 'Message received'].map((item, i) => (
                          <div key={i} className="flex items-center gap-3 bg-secondary/30 rounded-lg p-2">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                              <Bell className="text-primary" size={14} />
                            </div>
                            <div className="text-xs text-foreground">{item}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-primary" size={28} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Reviews */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Users <span className="gradient-text">Are Saying</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {reviews.map((review, index) => (
              <div key={index} className="glass rounded-xl p-6 text-center">
                <div className="flex justify-center mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-500 fill-yellow-500" size={16} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4">"{review.text}"</p>
                <div className="font-semibold text-foreground">{review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Download the App Today</h2>
            <p className="text-muted-foreground mb-8">
              Available for iOS and Android. Free for all WeLevel subscribers.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="lg" className="gap-3">
                <Apple size={20} />
                App Store
              </Button>
              <Button variant="glass" size="lg" className="gap-3">
                <Play size={20} />
                Google Play
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default DownloadAppPage;
