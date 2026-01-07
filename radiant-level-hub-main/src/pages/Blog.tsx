import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const featuredPost = {
    title: 'The Ultimate Guide to Marketing Automation in 2024',
    excerpt: 'Learn how to set up effective marketing automation workflows that nurture leads and drive conversions. We cover everything from email sequences to multi-channel campaigns.',
    author: 'Sarah Mitchell',
    date: 'Dec 10, 2024',
    readTime: '12 min read',
    category: 'Marketing',
    image: 'gradient-1',
  };

  const posts = [
    {
      title: '10 Ways to Increase Your Email Open Rates',
      excerpt: 'Discover proven strategies to get more people to open and engage with your emails.',
      author: 'James Rodriguez',
      date: 'Dec 8, 2024',
      readTime: '8 min read',
      category: 'Email Marketing',
      image: 'gradient-2',
    },
    {
      title: 'Building a Sales Pipeline That Actually Works',
      excerpt: 'A step-by-step guide to creating and managing an effective sales pipeline.',
      author: 'Emily Chen',
      date: 'Dec 5, 2024',
      readTime: '10 min read',
      category: 'Sales',
      image: 'gradient-3',
    },
    {
      title: 'SMS Marketing: Best Practices for 2024',
      excerpt: 'How to use SMS marketing effectively without annoying your customers.',
      author: 'Michael Thompson',
      date: 'Dec 3, 2024',
      readTime: '6 min read',
      category: 'Marketing',
      image: 'gradient-4',
    },
    {
      title: 'The Power of Customer Reviews',
      excerpt: 'Why online reviews matter and how to get more positive reviews for your business.',
      author: 'Sarah Mitchell',
      date: 'Nov 30, 2024',
      readTime: '7 min read',
      category: 'Reputation',
      image: 'gradient-5',
    },
    {
      title: 'Automating Your Appointment Booking',
      excerpt: 'Save time and reduce no-shows with automated appointment scheduling.',
      author: 'James Rodriguez',
      date: 'Nov 28, 2024',
      readTime: '5 min read',
      category: 'Productivity',
      image: 'gradient-6',
    },
    {
      title: 'CRM Best Practices for Small Businesses',
      excerpt: 'How to make the most of your CRM system to grow your business.',
      author: 'Emily Chen',
      date: 'Nov 25, 2024',
      readTime: '9 min read',
      category: 'CRM',
      image: 'gradient-7',
    },
  ];

  const categories = ['All', 'Marketing', 'Sales', 'CRM', 'Productivity', 'Reputation'];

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
              Blog
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Tips & <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Learn how to grow your business with our expert guides, tips, and industry insights.
            </p>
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
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  category === 'All'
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

      {/* Featured Post */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-2xl overflow-hidden max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-[4/3] md:aspect-auto bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-6xl font-bold text-primary-foreground/20">Featured</span>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="text-xs text-primary font-semibold uppercase tracking-wider mb-3">
                  {featuredPost.category}
                </span>
                <h2 className="text-2xl font-bold mb-4">{featuredPost.title}</h2>
                <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User size={14} />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} />
                    {featuredPost.readTime}
                  </div>
                </div>
                <Button variant="hero" className="w-fit">
                  Read Article
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article key={index} className="glass rounded-xl overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                <div className={`aspect-video bg-gradient-to-br ${
                  index % 3 === 0 ? 'from-primary to-accent' :
                  index % 3 === 1 ? 'from-accent to-blue-400' :
                  'from-violet-500 to-purple-400'
                } flex items-center justify-center`}>
                  <span className="text-2xl font-bold text-primary-foreground/20">{post.category}</span>
                </div>
                <div className="p-6">
                  <span className="text-xs text-primary font-semibold uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-semibold mt-2 mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-muted-foreground mb-8">
              Get the latest tips, guides, and industry insights delivered to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl glass border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 bg-card text-foreground placeholder:text-muted-foreground"
              />
              <Button variant="hero">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BlogPage;
