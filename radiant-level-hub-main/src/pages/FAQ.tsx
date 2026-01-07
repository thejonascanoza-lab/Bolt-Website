import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ChevronDown, Search, ArrowRight } from 'lucide-react';

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      name: 'Getting Started',
      faqs: [
        {
          question: 'What is WeLevel?',
          answer: 'WeLevel is an all-in-one CRM and marketing automation platform designed to help businesses capture leads, nurture prospects, and close deals more efficiently. It combines lead generation tools, email/SMS marketing, appointment scheduling, invoicing, and analytics in one powerful platform.',
        },
        {
          question: 'How do I get started with WeLevel?',
          answer: 'Getting started is easy! Simply sign up for a free 14-day trial, and you\'ll be guided through the setup process. Our onboarding wizard will help you import contacts, connect your calendar, and set up your first automation workflow.',
        },
        {
          question: 'Is there a free trial available?',
          answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card is required to start your trial.',
        },
      ],
    },
    {
      name: 'Features & Functionality',
      faqs: [
        {
          question: 'What features are included in WeLevel?',
          answer: 'WeLevel includes: CRM & sales pipelines, email & SMS marketing, automated nurture sequences, appointment booking, website chat widget, forms & surveys, phone system with autodialer, invoicing & payments, review management, and comprehensive analytics.',
        },
        {
          question: 'Can I integrate WeLevel with other tools?',
          answer: 'Absolutely! WeLevel integrates with hundreds of popular tools including Google Calendar, Outlook, Zapier, Stripe, QuickBooks, and many more. Our API also allows for custom integrations.',
        },
        {
          question: 'Does WeLevel support SMS marketing?',
          answer: 'Yes! WeLevel includes a powerful SMS marketing system that allows you to send automated text messages, set up drip campaigns, and communicate with leads directly from the platform.',
        },
      ],
    },
    {
      name: 'Billing & Pricing',
      faqs: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans.',
        },
        {
          question: 'Can I change my plan at any time?',
          answer: 'Yes, you can upgrade or downgrade your plan at any time. When you upgrade, you\'ll be prorated for the remainder of your billing cycle. When you downgrade, the change takes effect at the start of your next billing cycle.',
        },
        {
          question: 'Is there a contract or commitment?',
          answer: 'No! All plans are month-to-month with no long-term commitment required. You can cancel at any time without any cancellation fees.',
        },
        {
          question: 'Do you offer refunds?',
          answer: 'We offer a 30-day money-back guarantee for new customers. If you\'re not satisfied within the first 30 days, contact our support team for a full refund.',
        },
      ],
    },
    {
      name: 'Support & Training',
      faqs: [
        {
          question: 'What kind of support do you offer?',
          answer: 'We offer multiple support channels including email support for all plans, priority support and live chat for Professional plans, and dedicated account managers for Enterprise plans. We also have an extensive knowledge base and video tutorials.',
        },
        {
          question: 'Do you provide training?',
          answer: 'Yes! We offer free onboarding calls for all new customers, weekly live webinars, video tutorials, and comprehensive documentation. Enterprise plans include personalized team training sessions.',
        },
        {
          question: 'How can I contact support?',
          answer: 'You can reach our support team via email at support@welevel.com, through the in-app chat widget, or by phone during business hours (Enterprise plans only).',
        },
      ],
    },
  ];

  const allFaqs = categories.flatMap((cat, catIndex) => 
    cat.faqs.map((faq, faqIndex) => ({
      ...faq,
      category: cat.name,
      globalIndex: catIndex * 10 + faqIndex,
    }))
  );

  const filteredFaqs = searchQuery
    ? allFaqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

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
              Support
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Find answers to common questions about WeLevel. Can't find what you're looking for? Contact our support team.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl glass border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 bg-card text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredFaqs ? (
            <div className="max-w-3xl mx-auto">
              <p className="text-sm text-muted-foreground mb-6">
                Found {filteredFaqs.length} results for "{searchQuery}"
              </p>
              <div className="space-y-4">
                {filteredFaqs.map((faq) => (
                  <div key={faq.globalIndex} className="glass rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenIndex(openIndex === faq.globalIndex ? null : faq.globalIndex)}
                      className="w-full flex items-center justify-between p-6 text-left"
                    >
                      <div>
                        <span className="text-xs text-primary mb-1 block">{faq.category}</span>
                        <span className="font-semibold text-foreground">{faq.question}</span>
                      </div>
                      <ChevronDown
                        className={`text-muted-foreground transition-transform ${
                          openIndex === faq.globalIndex ? 'rotate-180' : ''
                        }`}
                        size={20}
                      />
                    </button>
                    {openIndex === faq.globalIndex && (
                      <div className="px-6 pb-6">
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-12">
              {categories.map((category, catIndex) => (
                <div key={category.name}>
                  <h2 className="text-2xl font-bold mb-6">{category.name}</h2>
                  <div className="space-y-4">
                    {category.faqs.map((faq, faqIndex) => {
                      const globalIndex = catIndex * 10 + faqIndex;
                      return (
                        <div key={globalIndex} className="glass rounded-xl overflow-hidden">
                          <button
                            onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                            className="w-full flex items-center justify-between p-6 text-left"
                          >
                            <span className="font-semibold text-foreground">{faq.question}</span>
                            <ChevronDown
                              className={`text-muted-foreground transition-transform flex-shrink-0 ml-4 ${
                                openIndex === globalIndex ? 'rotate-180' : ''
                              }`}
                              size={20}
                            />
                          </button>
                          {openIndex === globalIndex && (
                            <div className="px-6 pb-6">
                              <p className="text-muted-foreground">{faq.answer}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-8">
              Our support team is here to help. Reach out and we'll get back to you within 24 hours.
            </p>
            <Button variant="hero" size="xl">
              Contact Support
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default FAQPage;
