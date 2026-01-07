import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import BoltLogo from '@/components/BoltLogo';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  const navLinks = [
    {
      label: 'Features',
      children: [
        { label: 'Capture', href: '/capture', description: 'Lead generation tools' },
        { label: 'Nurture', href: '/nurture', description: 'Engagement automation' },
        { label: 'Close', href: '/close', description: 'Sales & conversion' },
      ],
    },
    {
      label: 'Resources',
      children: [
        { label: 'AI Employee', href: '/ai-employee', description: 'AI-powered assistant' },
        { label: 'Add-ons', href: '/addons', description: 'Extend your platform' },
        { label: 'Integrations', href: '/integrations', description: 'Connect your tools' },
        { label: 'Blog', href: '/blog', description: 'Tips & insights' },
        { label: 'FAQs', href: '/faq', description: 'Common questions' },
        { label: 'Mobile App', href: '/download-app', description: 'Get the app' },
      ],
    },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Affiliate', href: '/affiliate' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <BoltLogo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <div key={link.label} className="relative group">
              {link.children ? (
                <button
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium py-2"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {link.label}
                  <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                </button>
              ) : (
                <Link
                  to={link.href!}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium py-2"
                >
                  {link.label}
                </Link>
              )}

              {link.children && (
                <div
                  className={`absolute top-full left-0 mt-2 w-64 glass rounded-xl p-2 transition-all duration-200 ${
                    openDropdown === link.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="block px-4 py-3 rounded-lg hover:bg-secondary/10 transition-colors"
                    >
                      <div className="text-foreground font-medium text-sm">{child.label}</div>
                      <div className="text-muted-foreground text-xs">{child.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <a href="https://app.bolt.com" target="_blank" rel="noopener noreferrer">
              Login
            </a>
          </Button>
          <Button variant="default" size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Book a Demo
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden glass mt-2 mx-4 rounded-xl p-4 animate-slide-up max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.children ? (
                  <>
                    <button
                      className="flex items-center justify-between w-full text-muted-foreground py-2 px-3 rounded-lg hover:bg-secondary/10"
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openDropdown === link.label && (
                      <div className="pl-4 mt-1 space-y-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.href}
                            className="block py-2 px-3 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary/10"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={link.href!}
                    className="block text-muted-foreground py-2 px-3 rounded-lg hover:bg-secondary/10"
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <hr className="border-border my-2" />
            <Button variant="ghost" className="justify-start" asChild>
              <a href="https://app.bolt.com" target="_blank" rel="noopener noreferrer">
                Login
              </a>
            </Button>
            <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Book a Demo
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;