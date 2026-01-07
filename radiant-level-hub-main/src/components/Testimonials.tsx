import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Marketing Director',
      company: 'TechStart Inc.',
      image: 'SM',
      content: 'WeLevel transformed our sales process completely. We went from scattered spreadsheets to a unified system that our entire team loves. Our conversion rate increased by 40% in just 3 months.',
      rating: 5,
    },
    {
      name: 'James Rodriguez',
      role: 'CEO',
      company: 'Growth Agency',
      image: 'JR',
      content: 'The automation features alone save us 20+ hours per week. The ROI was evident within the first month. Best investment we\'ve made for our agency.',
      rating: 5,
    },
    {
      name: 'Emily Chen',
      role: 'Sales Manager',
      company: 'PropertyPro Realty',
      image: 'EC',
      content: 'As a real estate professional, follow-up is everything. WeLevel\'s automated nurture sequences ensure no lead ever falls through the cracks. Game changer!',
      rating: 5,
    },
    {
      name: 'Michael Thompson',
      role: 'Founder',
      company: 'Dental Practice Group',
      image: 'MT',
      content: 'Our patient bookings increased by 60% after implementing WeLevel. The online scheduling and reminder system has dramatically reduced no-shows.',
      rating: 5,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-primary font-semibold text-sm tracking-wider uppercase mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Loved by{' '}
            <span className="gradient-text">Thousands</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            See what our customers have to say about their experience with WeLevel.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 relative">
            <Quote className="absolute top-8 left-8 text-primary/20" size={48} />
            
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground mb-6">
                {testimonials[currentIndex].image}
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-500 fill-yellow-500" size={20} />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8 max-w-2xl">
                "{testimonials[currentIndex].content}"
              </blockquote>

              {/* Author */}
              <div>
                <div className="font-semibold text-foreground">
                  {testimonials[currentIndex].name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary/10 transition-colors"
              >
                <ChevronLeft className="text-foreground" size={20} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === currentIndex ? 'w-8 bg-primary' : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary/10 transition-colors"
              >
                <ChevronRight className="text-foreground" size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="mt-16">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by leading companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50">
            {['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Inc'].map((company) => (
              <div key={company} className="text-xl font-bold text-muted-foreground">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
