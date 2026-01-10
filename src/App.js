import React, { useState, useEffect } from 'react';
import { 
  Github, Globe, Mail, MapPin, Star, TrendingUp, Award,
  Briefcase, DollarSign, Clock, CheckCircle, ChevronRight, ExternalLink,
  Calendar, ArrowRight, Menu, X, Sun, Moon, Send, BarChart3, Code,
  Package, Layers, Smartphone, GraduationCap, Download
} from 'lucide-react';

export default function Portfolio() {
  const [theme, setTheme] = useState('dark');
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const downloadPDF = () => {
    window.open('/portfolio-pdf', '_blank');
  };

  const COLORS = {
    primary: theme === 'dark' ? '#d4af37' : '#8b7355',
    accent: theme === 'dark' ? '#2c5f4f' : '#4a7c6b',
    card: theme === 'dark' ? '#0f1419' : '#fafaf9',
    text: theme === 'dark' ? '#e8e6e3' : '#1c1917',
    textMuted: theme === 'dark' ? '#8b8680' : '#78716c',
    border: theme === 'dark' ? '#1f2937' : '#e7e5e4',
    background: theme === 'dark' ? '#0a0e12' : '#f5f5f4',
    hover: theme === 'dark' ? '#1a1f26' : '#fafaf9'
  };

  const stats = [
    { label: 'Job Success', value: '100%', icon: Award },
    { label: 'Total Revenue', value: '$16K+', icon: DollarSign },
    { label: 'Projects', value: '18+', icon: BarChart3 },
    { label: 'Certifications', value: '7', icon: GraduationCap }
  ];

  const products = [
    {
      id: 'bullingbear',
      title: 'BullingBear',
      category: 'SaaS Product',
      type: 'Own Product',
      description: 'Comprehensive trading journal platform for forex traders. Features trade logging, performance analytics, session analysis, replay functionality with TradingView integration, and advanced insights dashboard.',
      technologies: ['React', 'Node.js', 'TradingView API', 'MT5 Integration'],
      status: 'Active Development',
      link: null,
      metrics: { users: 'Beta', features: '15+', integrations: '3' }
    },
    {
      id: 'sheetsinsider',
      title: 'SheetsInsider',
      category: 'Digital Products',
      type: 'Gumroad Store',
      description: 'Collection of premium Google Sheets and Excel templates for personal finance. 8 products with perfect 5.0★ ratings including budget trackers, debt snowball, habit trackers, and net worth calculators.',
      technologies: ['Google Sheets', 'Excel', 'Advanced Formulas', 'Automation'],
      status: 'Active',
      link: 'https://sheetsinsider.gumroad.com',
      metrics: { products: '8', rating: '5.0★', revenue: '$1K+' }
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'Complete MT4 Expert Advisor',
      category: 'Full Development',
      platform: 'Freelancer',
      duration: 'Aug 2024',
      value: '$9,655',
      rating: 5.0,
      status: 'Delivered',
      description: 'Comprehensive EA with advanced technical analysis, backtesting framework, and optimization. Professional-grade solution exceeding client expectations.',
      technologies: ['MQL4', 'Technical Analysis', 'Backtesting'],
      testimonial: 'Very professional and really good at what he does. Highly recommended.',
      client: 'Luke Karel D., Gold Coast'
    },
    {
      id: 2,
      title: 'Automated Trading Bot',
      category: 'Machine Learning',
      platform: 'Upwork',
      duration: 'Jun 2022 - Jan 2024',
      value: '$4,000',
      rating: 5.0,
      status: 'Delivered',
      description: 'Fully automated trading system with ML integration for pattern recognition, real-time analysis, and comprehensive reporting dashboard.',
      technologies: ['Python', 'MQL5', 'REST APIs', 'WebSocket', 'ML'],
      testimonial: 'Thank you so much for your generous feedback! Pleasure working with you.',
      client: 'Confidential'
    },
    {
      id: 3,
      title: 'MT5 Expert Advisor',
      category: 'MetaTrader 5',
      platform: 'Upwork',
      duration: 'Oct 2023 - Present',
      value: '$600',
      rating: 5.0,
      status: 'In Progress',
      description: 'Sophisticated EA with advanced entry logic, multi-timeframe analysis, and dynamic risk management protocols.',
      technologies: ['MQL5', 'Custom Indicators', 'Risk Management'],
      testimonial: null,
      client: 'Confidential'
    },
    {
      id: 4,
      title: 'MT4 Expert Advisor',
      category: 'MetaTrader 4',
      platform: 'Upwork',
      duration: 'Aug 2023 - Sep 2023',
      value: '$400',
      rating: 5.0,
      status: 'Delivered',
      description: 'High-performance EA with multi-currency support and advanced money management for scalping and swing trading.',
      technologies: ['MQL4', 'Multi-currency', 'Money Management'],
      testimonial: "Amon's exceptional knowledge and commitment make him a remarkable asset.",
      client: 'Confidential'
    },
    {
      id: 5,
      title: 'MT4 EA Live Trading',
      category: 'Troubleshooting',
      platform: 'Freelancer',
      duration: 'Nov 2025',
      value: '$355',
      rating: 5.0,
      status: 'Delivered',
      description: 'Expert troubleshooting and optimization of live trading systems with complex integration challenges.',
      technologies: ['MQL4', 'File I/O', 'Excel Integration'],
      testimonial: 'Exceptional developer who understands trading background with great insights.',
      client: 'Ales S., London'
    },
    {
      id: 6,
      title: 'Portfolio Management EA',
      category: 'Risk Management',
      platform: 'Upwork',
      duration: 'Sep 2025 - Nov 2025',
      value: '$270',
      rating: 5.0,
      status: 'Delivered',
      description: 'Multi-strategy EA with portfolio management, drawdown protection, and dynamic position sizing.',
      technologies: ['MQL4', 'Portfolio Management', 'Risk Control'],
      testimonial: null,
      client: 'Confidential'
    }
  ];

  const certifications = [
    {
      title: 'Complete Python Developer in 2023: Zero to Mastery',
      issuer: 'ZeroToMastery',
      date: 'Jul 2023',
      credential: 'CERT_XL5GWV00'
    },
    {
      title: 'Dart: The Complete Developer\'s Guide',
      issuer: 'ZeroToMastery',
      date: 'Aug 2023',
      credential: 'CERT_02JCR9D'
    },
    {
      title: 'Flutter Bootcamp: Zero to Mastery',
      issuer: 'ZeroToMastery',
      date: 'Aug 2023',
      credential: 'CERT_RVZ9CH50'
    },
    {
      title: 'Excel Skills for Business Specialization',
      issuer: 'Macquarie University (Coursera)',
      date: 'Dec 2022',
      credential: 'MVFUPJZUTQZW'
    },
    {
      title: 'Data Science with Python',
      issuer: 'Certification Provider',
      date: 'Dec 2021',
      credential: '3084516'
    },
    {
      title: 'Introduction to Data Science',
      issuer: 'Certification Provider',
      date: 'Dec 2021',
      credential: '3085378'
    },
    {
      title: 'Web Scraping with Beautiful Soup',
      issuer: 'Certification Provider',
      date: 'Dec 2021',
      credential: '3092223'
    }
  ];

  const skills = {
    'Trading Platforms': [
      { name: 'MQL4', level: 95 },
      { name: 'MQL5', level: 95 },
      { name: 'Pine Script', level: 90 },
      { name: 'MetaTrader', level: 98 }
    ],
    'Development': [
      { name: 'React.js', level: 90 },
      { name: 'JavaScript', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'Node.js', level: 85 },
      { name: 'Flutter/Dart', level: 85 }
    ],
    'Trading Expertise': [
      { name: 'Algorithmic Trading', level: 95 },
      { name: 'Risk Management', level: 92 },
      { name: 'Technical Analysis', level: 90 },
      { name: 'Backtesting', level: 93 }
    ]
  };

  const navigation = [
    { id: 'about', label: 'About' },
    { id: 'metrics', label: 'Metrics' },
    { id: 'products', label: 'Products' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: COLORS.background }}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md shadow-sm' : ''
      }`} style={{ 
        backgroundColor: scrolled ? `${COLORS.card}f0` : 'transparent',
        borderBottom: scrolled ? `1px solid ${COLORS.border}` : 'none'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-sm flex items-center justify-center font-serif tracking-wider border text-sm sm:text-lg"
                   style={{ 
                     backgroundColor: COLORS.card,
                     borderColor: COLORS.primary,
                     color: COLORS.primary
                   }}>
                AC
              </div>
              <div className="hidden sm:block">
                <div className="font-serif text-sm sm:text-base tracking-wide" style={{ color: COLORS.text }}>
                  Amon Cheruiyot
                </div>
                <div className="text-xs font-light tracking-widest uppercase" style={{ color: COLORS.textMuted }}>
                  Developer & Entrepreneur
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              {navigation.map(nav => (
                <button
                  key={nav.id}
                  onClick={() => scrollToSection(nav.id)}
                  className="text-xs lg:text-sm font-light tracking-wide transition-colors relative group"
                  style={{ 
                    color: activeSection === nav.id ? COLORS.primary : COLORS.textMuted 
                  }}
                >
                  {nav.label}
                  <span 
                    className="absolute -bottom-1 left-0 h-px bg-current transition-all duration-300"
                    style={{ width: activeSection === nav.id ? '100%' : '0%' }}
                  />
                </button>
              ))}
              <button
                onClick={() => setShowPdfModal(true)}
                className="p-2 rounded-sm border transition-colors"
                style={{ 
                  borderColor: COLORS.border,
                  color: COLORS.text 
                }}
                title="Download PDF"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-sm border transition-colors"
                style={{ 
                  borderColor: COLORS.border,
                  color: COLORS.text 
                }}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              style={{ color: COLORS.text }}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 pt-2 border-t" style={{ borderColor: COLORS.border }}>
              <div className="space-y-1">
                {navigation.map(nav => (
                  <button
                    key={nav.id}
                    onClick={() => scrollToSection(nav.id)}
                    className="w-full text-left px-3 py-2 text-sm font-light tracking-wide transition-colors"
                    style={{ 
                      color: activeSection === nav.id ? COLORS.primary : COLORS.text,
                      backgroundColor: activeSection === nav.id ? `${COLORS.primary}10` : 'transparent'
                    }}
                  >
                    {nav.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowPdfModal(true);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-light tracking-wide transition-colors flex items-center gap-2"
                  style={{ color: COLORS.text }}
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-24 sm:pt-32 pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-sm mb-6 sm:mb-8 border"
                   style={{ 
                     borderColor: COLORS.primary,
                     backgroundColor: `${COLORS.primary}10`
                   }}>
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-pulse" style={{ backgroundColor: COLORS.primary }} />
                <span className="text-xs font-light tracking-widest uppercase" style={{ color: COLORS.primary }}>
                  Available for Select Projects
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6 tracking-tight leading-tight" 
                  style={{ color: COLORS.text }}>
                Amon<br/>Cheruiyot
              </h1>
              
              <div className="h-px w-16 sm:w-24 mb-4 sm:mb-6" style={{ backgroundColor: COLORS.primary }} />

              <h2 className="text-lg sm:text-xl lg:text-2xl font-light mb-6 sm:mb-8 tracking-wide leading-relaxed" 
                  style={{ color: COLORS.textMuted }}>
                Developer, Entrepreneur & Algorithmic Trading Specialist
              </h2>

              <p className="text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl font-light" 
                 style={{ color: COLORS.textMuted }}>
                Full-stack developer and entrepreneur with expertise in algorithmic trading systems, 
                SaaS products, and digital tools. Creator of <span className="font-medium" style={{ color: COLORS.primary }}>BullingBear</span> trading journal 
                and <span className="font-medium" style={{ color: COLORS.primary }}>SheetsInsider</span> templates. Maintaining{' '}
                <span className="font-medium" style={{ color: COLORS.primary }}>100% job success</span> across Upwork and Freelancer 
                with <span className="font-medium" style={{ color: COLORS.primary }}>$16K+</span> in completed projects and{' '}
                <span className="font-medium" style={{ color: COLORS.primary }}>7 certifications</span>.
              </p>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 sm:mb-10 text-sm">
                <MapPin className="w-4 h-4" style={{ color: COLORS.primary }} />
                <span className="font-light tracking-wide" style={{ color: COLORS.textMuted }}>
                  Eldoret, Kenya
                </span>
                <div className="w-1 h-1 rounded-full" style={{ backgroundColor: COLORS.border }} />
                <span className="font-light tracking-wide" style={{ color: COLORS.textMuted }}>
                  UTC+3
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href="https://www.upwork.com/freelancers/~0100bba04ce79cde7a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px] text-sm sm:text-base"
                  style={{ 
                    backgroundColor: COLORS.primary,
                    borderColor: COLORS.primary,
                    color: theme === 'dark' ? '#0a0e12' : '#fafaf9'
                  }}
                >
                  <Briefcase className="w-4 h-4" />
                  View Work
                  <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                </a>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px] text-sm sm:text-base"
                  style={{ 
                    borderColor: COLORS.border,
                    color: COLORS.text 
                  }}
                >
                  <Mail className="w-4 h-4" />
                  Get In Touch
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border shadow-2xl overflow-hidden"
                   style={{ 
                     backgroundColor: COLORS.card,
                     borderColor: COLORS.border 
                   }}>
                <div className="p-6 sm:p-8 border-b" style={{ borderColor: COLORS.border }}>
                  <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-4 sm:mb-6 rounded-sm border flex items-center justify-center font-serif text-4xl sm:text-5xl tracking-wider"
                       style={{ 
                         borderColor: COLORS.primary,
                         color: COLORS.primary 
                       }}>
                    AC
                  </div>
                  <div className="text-center">
                    <div className="font-serif text-xl sm:text-2xl mb-2" style={{ color: COLORS.text }}>
                      Amon Cheruiyot
                    </div>
                    <div className="text-xs sm:text-sm font-light tracking-widest uppercase" style={{ color: COLORS.textMuted }}>
                      Developer & Entrepreneur
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between py-2 sm:py-3 border-b text-sm sm:text-base" style={{ borderColor: COLORS.border }}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.primary }} />
                      <span className="font-light tracking-wide" style={{ color: COLORS.text }}>
                        Success Rate
                      </span>
                    </div>
                    <span className="font-serif text-base sm:text-lg" style={{ color: COLORS.primary }}>100%</span>
                  </div>

                  <div className="flex items-center justify-between py-2 sm:py-3 border-b text-sm sm:text-base" style={{ borderColor: COLORS.border }}>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.primary }} />
                      <span className="font-light tracking-wide" style={{ color: COLORS.text }}>
                        Client Rating
                      </span>
                    </div>
                    <span className="font-serif text-base sm:text-lg" style={{ color: COLORS.primary }}>5.0★</span>
                  </div>

                  <div className="flex items-center justify-between py-2 sm:py-3 text-sm sm:text-base">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.primary }} />
                      <span className="font-light tracking-wide" style={{ color: COLORS.text }}>
                        Rate
                      </span>
                    </div>
                    <span className="font-serif text-base sm:text-lg" style={{ color: COLORS.primary }}>$20/hr</span>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                  <div className="flex items-center justify-around pt-4 sm:pt-6 border-t" style={{ borderColor: COLORS.border }}>
                    <a
                      href="https://github.com/AmonCheruiyotHQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 sm:p-3 rounded-sm border transition-all hover:translate-y-[-2px]"
                      style={{ borderColor: COLORS.border }}
                    >
                      <Github className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.text }} />
                    </a>
                    <a
                      href="https://sheetsinsider.gumroad.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 sm:p-3 rounded-sm border transition-all hover:translate-y-[-2px]"
                      style={{ borderColor: COLORS.border }}
                    >
                      <Package className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.text }} />
                    </a>
                    <button
                      onClick={() => scrollToSection('contact')}
                      className="p-2 sm:p-3 rounded-sm border transition-all hover:translate-y-[-2px]"
                      style={{ borderColor: COLORS.border }}
                    >
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.text }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section id="metrics" className="py-12 sm:py-16 lg:py-20 border-y" style={{ 
        borderColor: COLORS.border,
        backgroundColor: COLORS.card 
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-3 sm:mb-4" style={{ color: COLORS.primary }} />
                  <div className="font-serif text-2xl sm:text-3xl lg:text-4xl mb-1 sm:mb-2" style={{ color: COLORS.text }}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-light tracking-wider uppercase" style={{ color: COLORS.textMuted }}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
              Own Products
            </h2>
            <div className="h-px w-12 sm:w-16 mx-auto mb-4 sm:mb-6" style={{ backgroundColor: COLORS.primary }} />
            <p className="text-sm sm:text-base lg:text-lg font-light" style={{ color: COLORS.textMuted }}>
              Building solutions for traders and professionals
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {products.map((product) => (
              <div key={product.id}
                   className="group rounded-sm border transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] overflow-hidden"
                   style={{ 
                     backgroundColor: COLORS.card,
                     borderColor: COLORS.border 
                   }}>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <div className="text-xs font-light tracking-widest uppercase mb-2" 
                           style={{ color: COLORS.primary }}>
                        {product.category}
                      </div>
                      <h3 className="font-serif text-2xl mb-3" style={{ color: COLORS.text }}>
                        {product.title}
                      </h3>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border text-xs font-light tracking-wide"
                           style={{ borderColor: COLORS.primary, color: COLORS.primary }}>
                        {product.type}
                      </div>
                    </div>
                    {product.id === 'bullingbear' ? (
                      <Layers className="w-8 h-8" style={{ color: COLORS.primary }} />
                    ) : (
                      <Package className="w-8 h-8" style={{ color: COLORS.primary }} />
                    )}
                  </div>

                  <p className="text-sm font-light leading-relaxed mb-6" 
                     style={{ color: COLORS.textMuted }}>
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.technologies.map((tech, i) => (
                      <span key={i}
                            className="px-3 py-1 rounded-sm text-xs font-light tracking-wide border"
                            style={{ 
                              borderColor: COLORS.border,
                              color: COLORS.textMuted 
                            }}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-sm" style={{ backgroundColor: COLORS.hover }}>
                    {Object.entries(product.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="font-serif text-lg mb-1" style={{ color: COLORS.primary }}>
                          {value}
                        </div>
                        <div className="text-xs font-light uppercase tracking-wide" style={{ color: COLORS.textMuted }}>
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t" 
                       style={{ borderColor: COLORS.border }}>
                    <span className="px-3 py-1 rounded-sm text-xs font-light tracking-wide border"
                          style={{ 
                            borderColor: COLORS.accent,
                            color: COLORS.accent
                          }}>
                      {product.status}
                    </span>
                    {product.id === 'bullingbear' ? (
                      <button
                        onClick={() => window.open('/bullingbear', '_blank')}
                        className="inline-flex items-center gap-2 text-sm font-light tracking-wide transition-colors hover:opacity-70"
                        style={{ color: COLORS.primary }}
                      >
                        View Landing
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    ) : product.link && (
                      <a
                        href={product.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-light tracking-wide transition-colors hover:opacity-70"
                        style={{ color: COLORS.primary }}
                      >
                        View Store
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-12 sm:py-16 lg:py-20 border-y" style={{ 
        borderColor: COLORS.border,
        backgroundColor: COLORS.card 
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
              Client Projects
            </h2>
            <div className="h-px w-12 sm:w-16 mx-auto mb-4 sm:mb-6" style={{ backgroundColor: COLORS.primary }} />
            <p className="text-sm sm:text-base lg:text-lg font-light" style={{ color: COLORS.textMuted }}>
              Selected works from Upwork and Freelancer
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {projects.map((project) => (
              <div key={project.id}
                   className="group rounded-sm border transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px] cursor-pointer overflow-hidden"
                   style={{ 
                     backgroundColor: COLORS.background,
                     borderColor: COLORS.border 
                   }}
                   onClick={() => setSelectedProject(project)}>
                <div className="p-4 sm:p-6 lg:p-8">
                  <div className="flex items-start justify-between mb-4 sm:mb-6">
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-light tracking-widest uppercase mb-2" 
                           style={{ color: COLORS.primary }}>
                        {project.category} · {project.platform}
                      </div>
                      <h3 className="font-serif text-base sm:text-lg lg:text-xl mb-2 sm:mb-3 truncate" style={{ color: COLORS.text }}>
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-light" 
                           style={{ color: COLORS.textMuted }}>
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="truncate">{project.duration}</span>
                      </div>
                    </div>
                    <div className="flex gap-0.5 flex-shrink-0 ml-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" style={{ color: COLORS.primary }} />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-light leading-relaxed mb-4 sm:mb-6 line-clamp-3" 
                     style={{ color: COLORS.textMuted }}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span key={i}
                            className="px-2 sm:px-3 py-1 rounded-sm text-xs font-light tracking-wide border whitespace-nowrap"
                            style={{ 
                              borderColor: COLORS.border,
                              color: COLORS.textMuted 
                            }}>
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 sm:px-3 py-1 rounded-sm text-xs font-light tracking-wide border"
                            style={{ 
                              borderColor: COLORS.border,
                              color: COLORS.textMuted 
                            }}>
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 sm:pt-6 border-t text-sm sm:text-base" 
                       style={{ borderColor: COLORS.border }}>
                    <div className="font-serif text-base sm:text-lg lg:text-xl" style={{ color: COLORS.text }}>
                      {project.value}
                    </div>
                    <span className="px-2 sm:px-3 py-1 rounded-sm text-xs font-light tracking-wide border"
                          style={{ 
                            borderColor: project.status === 'Delivered' ? COLORS.primary : COLORS.accent,
                            color: project.status === 'Delivered' ? COLORS.primary : COLORS.accent
                          }}>
                      {project.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
              Technical Skills
            </h2>
            <div className="h-px w-12 sm:w-16 mx-auto mb-4 sm:mb-6" style={{ backgroundColor: COLORS.primary }} />
            <p className="text-sm sm:text-base lg:text-lg font-light" style={{ color: COLORS.textMuted }}>
              Proficiency across trading and development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category}>
                <h3 className="font-serif text-lg sm:text-xl mb-6 sm:mb-8 text-center" style={{ color: COLORS.text }}>
                  {category}
                </h3>
                <div className="space-y-4 sm:space-y-6">
                  {skillList.map((skill, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2 sm:mb-3 text-sm sm:text-base">
                        <span className="font-light tracking-wide" style={{ color: COLORS.text }}>
                          {skill.name}
                        </span>
                        <span className="font-light" style={{ color: COLORS.textMuted }}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="relative h-px" style={{ backgroundColor: COLORS.border }}>
                        <div
                          className="absolute top-0 left-0 h-full transition-all duration-1000"
                          style={{ 
                            backgroundColor: COLORS.primary,
                            width: `${skill.level}%`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-16 sm:mt-20">
            <h3 className="font-serif text-2xl sm:text-3xl mb-6 sm:mb-8 text-center" style={{ color: COLORS.text }}>
              Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {certifications.map((cert, idx) => (
                <div key={idx}
                     className="flex items-start gap-4 p-4 sm:p-6 rounded-sm border"
                     style={{ 
                       backgroundColor: COLORS.card,
                       borderColor: COLORS.border 
                     }}>
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 mt-1" style={{ color: COLORS.primary }} />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-light text-sm sm:text-base mb-1 leading-snug" style={{ color: COLORS.text }}>
                      {cert.title}
                    </h4>
                    <p className="text-xs font-light mb-1" style={{ color: COLORS.textMuted }}>
                      {cert.issuer}
                    </p>
                    <p className="text-xs font-light" style={{ color: COLORS.textMuted }}>
                      {cert.date} · {cert.credential}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 border-t" style={{ 
        borderColor: COLORS.border,
        backgroundColor: COLORS.card 
      }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
              Get In Touch
            </h2>
            <div className="h-px w-12 sm:w-16 mx-auto mb-4 sm:mb-6" style={{ backgroundColor: COLORS.primary }} />
            <p className="text-sm sm:text-base lg:text-lg font-light" style={{ color: COLORS.textMuted }}>
              Open to select collaborations
            </p>
          </div>

          <div className="rounded-sm border shadow-xl p-6 sm:p-8 lg:p-12"
               style={{ 
                 backgroundColor: COLORS.background,
                 borderColor: COLORS.border 
               }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
              <a
                href="https://www.upwork.com/freelancers/~0100bba04ce79cde7a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-sm border transition-all hover:translate-y-[-2px]"
                style={{ borderColor: COLORS.border }}
              >
                <div className="p-2 sm:p-3 rounded-sm border flex-shrink-0" style={{ borderColor: COLORS.primary }}>
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.primary }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-light tracking-wide mb-1 text-sm sm:text-base truncate" style={{ color: COLORS.text }}>
                    Upwork
                  </div>
                  <div className="text-xs font-light tracking-wider truncate" style={{ color: COLORS.textMuted }}>
                    100% Success Rate
                  </div>
                </div>
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" style={{ color: COLORS.textMuted }} />
              </a>

              <a
                href="https://www.freelancer.com/u/amoncheruiyothq"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-sm border transition-all hover:translate-y-[-2px]"
                style={{ borderColor: COLORS.border }}
              >
                <div className="p-2 sm:p-3 rounded-sm border flex-shrink-0" style={{ borderColor: COLORS.primary }}>
                  <Globe className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.primary }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-light tracking-wide mb-1 text-sm sm:text-base truncate" style={{ color: COLORS.text }}>
                    Freelancer
                  </div>
                  <div className="text-xs font-light tracking-wider truncate" style={{ color: COLORS.textMuted }}>
                    5.0★ Rating
                  </div>
                </div>
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" style={{ color: COLORS.textMuted }} />
              </a>

              <a
                href="https://github.com/AmonCheruiyotHQ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-sm border transition-all hover:translate-y-[-2px]"
                style={{ borderColor: COLORS.border }}
              >
                <div className="p-2 sm:p-3 rounded-sm border flex-shrink-0" style={{ borderColor: COLORS.primary }}>
                  <Github className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.primary }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-light tracking-wide mb-1 text-sm sm:text-base truncate" style={{ color: COLORS.text }}>
                    GitHub
                  </div>
                  <div className="text-xs font-light tracking-wider truncate" style={{ color: COLORS.textMuted }}>
                    Code Repository
                  </div>
                </div>
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" style={{ color: COLORS.textMuted }} />
              </a>

              <a
                href="mailto:amoncheruiyothq@gmail.com"
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-6 rounded-sm border transition-all hover:translate-y-[-2px]"
                style={{ borderColor: COLORS.border }}
              >
                <div className="p-2 sm:p-3 rounded-sm border flex-shrink-0" style={{ borderColor: COLORS.primary }}>
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: COLORS.primary }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-light tracking-wide mb-1 text-sm sm:text-base truncate" style={{ color: COLORS.text }}>
                    Email
                  </div>
                  <div className="text-xs font-light tracking-wider truncate" style={{ color: COLORS.textMuted }}>
                    Direct Contact
                  </div>
                </div>
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" style={{ color: COLORS.textMuted }} />
              </a>
            </div>

            <div className="text-center pt-6 sm:pt-8 border-t" style={{ borderColor: COLORS.border }}>
              <p className="text-xs sm:text-sm font-light mb-4 sm:mb-6 tracking-wide px-4" style={{ color: COLORS.textMuted }}>
                Contract-to-hire opportunities considered · Response within 3 business days
              </p>
              <button
                onClick={() => window.open('https://www.upwork.com/freelancers/~0100bba04ce79cde7a', '_blank')}
                className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px] text-sm sm:text-base"
                style={{ 
                  backgroundColor: COLORS.primary,
                  borderColor: COLORS.primary,
                  color: theme === 'dark' ? '#0a0e12' : '#fafaf9'
                }}
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 border-t" style={{ 
        borderColor: COLORS.border,
        backgroundColor: COLORS.background 
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-sm border flex items-center justify-center font-serif text-xs sm:text-sm tracking-wider"
                   style={{ 
                     borderColor: COLORS.primary,
                     color: COLORS.primary 
                   }}>
                AC
              </div>
              <span className="text-xs sm:text-sm font-light tracking-wide" style={{ color: COLORS.textMuted }}>
                © 2026 Amon Cheruiyot
              </span>
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <a href="https://github.com/AmonCheruiyotHQ" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="transition-opacity hover:opacity-70"
                 style={{ color: COLORS.textMuted }}>
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="https://sheetsinsider.gumroad.com" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="transition-opacity hover:opacity-70"
                 style={{ color: COLORS.textMuted }}>
                <Package className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="mailto:amoncheruiyothq@gmail.com"
                 className="transition-opacity hover:opacity-70"
                 style={{ color: COLORS.textMuted }}>
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
             onClick={() => setSelectedProject(null)}>
          <div className="rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto border shadow-2xl"
               style={{ 
                 backgroundColor: COLORS.card,
                 borderColor: COLORS.border 
               }}
               onClick={(e) => e.stopPropagation()}>
            <div className="p-6 sm:p-8 border-b sticky top-0 z-10"
                 style={{ 
                   backgroundColor: COLORS.card,
                   borderColor: COLORS.border 
                 }}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-light tracking-widest uppercase mb-2 sm:mb-3" 
                       style={{ color: COLORS.primary }}>
                    {selectedProject.category} · {selectedProject.platform}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl mb-2 sm:mb-3" style={{ color: COLORS.text }}>
                    {selectedProject.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm font-light" 
                       style={{ color: COLORS.textMuted }}>
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span>{selectedProject.duration}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-sm border transition-colors flex-shrink-0"
                  style={{ borderColor: COLORS.border }}
                >
                  <X className="w-5 h-5" style={{ color: COLORS.textMuted }} />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div className="text-center p-4 sm:p-6 rounded-sm border" 
                     style={{ borderColor: COLORS.border }}>
                  <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 sm:mb-3" style={{ color: COLORS.primary }} />
                  <div className="font-serif text-lg sm:text-xl lg:text-2xl mb-1" style={{ color: COLORS.text }}>
                    {selectedProject.value}
                  </div>
                  <div className="text-xs font-light tracking-wide" style={{ color: COLORS.textMuted }}>
                    Value
                  </div>
                </div>
                <div className="text-center p-4 sm:p-6 rounded-sm border" 
                     style={{ borderColor: COLORS.border }}>
                  <Star className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 sm:mb-3 fill-current" style={{ color: COLORS.primary }} />
                  <div className="font-serif text-lg sm:text-xl lg:text-2xl mb-1" style={{ color: COLORS.text }}>
                    {selectedProject.rating}.0
                  </div>
                  <div className="text-xs font-light tracking-wide" style={{ color: COLORS.textMuted }}>
                    Rating
                  </div>
                </div>
                <div className="text-center p-4 sm:p-6 rounded-sm border" 
                     style={{ borderColor: COLORS.border }}>
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 mx-auto mb-2 sm:mb-3" 
                               style={{ color: COLORS.primary }} />
                  <div className="font-serif text-lg sm:text-xl lg:text-2xl mb-1" style={{ color: COLORS.text }}>
                    {selectedProject.status}
                  </div>
                  <div className="text-xs font-light tracking-wide" style={{ color: COLORS.textMuted }}>
                    Status
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base font-light leading-relaxed" style={{ color: COLORS.textMuted }}>
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
                  Technical Stack
                </h4>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {selectedProject.technologies.map((tech, i) => (
                    <span key={i}
                          className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-sm text-xs sm:text-sm font-light tracking-wide border"
                          style={{ 
                            borderColor: COLORS.border,
                            color: COLORS.textMuted 
                          }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.client && (
                <div>
                  <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
                    Client
                  </h4>
                  <p className="text-sm sm:text-base font-light" style={{ color: COLORS.textMuted }}>
                    {selectedProject.client}
                  </p>
                </div>
              )}

              {selectedProject.testimonial && (
                <div className="p-4 sm:p-6 rounded-sm border-l-2"
                     style={{ 
                       backgroundColor: `${COLORS.primary}05`,
                       borderColor: COLORS.primary 
                     }}>
                  <h4 className="font-serif text-lg sm:text-xl mb-3 sm:mb-4" style={{ color: COLORS.text }}>
                    Client Testimonial
                  </h4>
                  <p className="text-sm sm:text-base font-light italic leading-relaxed mb-3 sm:mb-4" 
                     style={{ color: COLORS.textMuted }}>
                    "{selectedProject.testimonial}"
                  </p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-current" style={{ color: COLORS.primary }} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PDF Modal */}
      {showPdfModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
             onClick={() => setShowPdfModal(false)}>
          <div className="rounded-sm max-w-md w-full border shadow-2xl p-6 sm:p-8"
               style={{ 
                 backgroundColor: COLORS.card,
                 borderColor: COLORS.border 
               }}
               onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="font-serif text-2xl mb-2" style={{ color: COLORS.text }}>
                  Download Portfolio PDF
                </h3>
                <p className="text-sm font-light" style={{ color: COLORS.textMuted }}>
                  Get a print-ready version of your portfolio
                </p>
              </div>
              <button
                onClick={() => setShowPdfModal(false)}
                className="p-2 rounded-sm border transition-colors"
                style={{ borderColor: COLORS.border }}
              >
                <X className="w-5 h-5" style={{ color: COLORS.textMuted }} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-sm border" style={{ borderColor: COLORS.border, backgroundColor: COLORS.hover }}>
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle className="w-5 h-5" style={{ color: COLORS.primary }} />
                  <span className="text-sm font-light" style={{ color: COLORS.text }}>What's included:</span>
                </div>
                <ul className="space-y-2 text-xs font-light" style={{ color: COLORS.textMuted }}>
                  <li>• Professional summary & education</li>
                  <li>• All 6 client projects ($16K+)</li>
                  <li>• BullingBear & SheetsInsider products</li>
                  <li>• 7 professional certifications</li>
                  <li>• Skills breakdown & testimonials</li>
                  <li>• Contact information & links</li>
                </ul>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    // Create the PDF HTML content
                    const pdfWindow = window.open('', '_blank');
                    if (pdfWindow) {
                      pdfWindow.document.write(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Amon Cheruiyot - Professional Portfolio</title>
    <style>
        @media print {
            @page { size: A4; margin: 0; }
            body { margin: 0; padding: 0; }
            .no-print { display: none !important; }
            .page-break { page-break-after: always; }
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Georgia, serif; color: #1c1917; background: #fff; line-height: 1.6; }
        .container { max-width: 210mm; margin: 0 auto; background: white; }
        .header { background: linear-gradient(135deg, #0a0e12 0%, #1a1f26 100%); color: #e8e6e3; padding: 40px; text-align: center; border-bottom: 3px solid #d4af37; }
        .monogram { width: 80px; height: 80px; border: 2px solid #d4af37; display: inline-flex; align-items: center; justify-content: center; font-size: 36px; color: #d4af37; font-weight: bold; margin-bottom: 20px; letter-spacing: 2px; }
        .name { font-size: 48px; font-weight: 300; margin-bottom: 10px; letter-spacing: 2px; }
        .title { font-size: 18px; color: #d4af37; font-weight: 300; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 20px; }
        .contact-bar { display: flex; justify-content: center; gap: 30px; flex-wrap: wrap; margin-top: 20px; font-size: 13px; color: #8b8680; }
        .section { padding: 40px; }
        .section-title { font-size: 28px; color: #1c1917; margin-bottom: 5px; font-weight: 300; letter-spacing: 1px; }
        .divider { width: 60px; height: 1px; background: #d4af37; margin-bottom: 25px; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin: 30px 0; padding: 30px; background: #fafaf9; border: 1px solid #e7e5e4; }
        .stat-item { text-align: center; padding: 20px; }
        .stat-value { font-size: 36px; color: #d4af37; font-weight: 300; margin-bottom: 8px; }
        .stat-label { font-size: 11px; color: #78716c; text-transform: uppercase; letter-spacing: 2px; font-weight: 300; }
        .about-text { font-size: 14px; color: #78716c; line-height: 1.8; margin-bottom: 20px; font-weight: 300; }
        .highlight { color: #8b7355; font-weight: 400; }
        .print-button { position: fixed; top: 20px; right: 20px; padding: 15px 30px; background: #d4af37; color: #0a0e12; border: none; cursor: pointer; font-size: 14px; font-weight: 400; letter-spacing: 1px; z-index: 1000; font-family: Georgia, serif; }
        .print-button:hover { background: #8b7355; }
        .page-break { page-break-after: always; }
        .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-top: 20px; }
        .project-card { border: 1px solid #e7e5e4; padding: 25px; background: #fafaf9; }
        .project-category { font-size: 10px; color: #d4af37; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px; font-weight: 300; }
        .project-title { font-size: 16px; color: #1c1917; margin-bottom: 8px; font-weight: 400; }
        .project-duration { font-size: 11px; color: #78716c; margin-bottom: 12px; font-weight: 300; }
        .project-desc { font-size: 12px; color: #78716c; line-height: 1.6; margin-bottom: 15px; font-weight: 300; }
        .project-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 15px; border-top: 1px solid #e7e5e4; }
        .project-value { font-size: 18px; color: #1c1917; font-weight: 300; }
        .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin-top: 20px; }
        .skill-category { font-size: 16px; color: #1c1917; margin-bottom: 20px; text-align: center; font-weight: 300; }
        .skill-item { margin-bottom: 18px; }
        .skill-header { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 12px; }
        .skill-bar { height: 1px; background: #e7e5e4; position: relative; }
        .skill-fill { position: absolute; left: 0; top: 0; height: 100%; background: #d4af37; }
        .certifications-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-top: 20px; }
        .cert-card { border: 1px solid #e7e5e4; padding: 20px; background: #fafaf9; display: flex; gap: 15px; }
        .cert-icon { color: #d4af37; font-size: 24px; }
        .cert-title { font-size: 13px; color: #1c1917; margin-bottom: 5px; font-weight: 400; line-height: 1.4; }
        .cert-issuer { font-size: 11px; color: #78716c; margin-bottom: 3px; font-weight: 300; }
        .cert-date { font-size: 10px; color: #78716c; font-weight: 300; }
        .testimonial { background: #fafaf9; border-left: 3px solid #d4af37; padding: 20px 25px; margin: 20px 0; font-style: italic; font-size: 13px; color: #78716c; line-height: 1.7; font-weight: 300; }
        .testimonial-author { font-style: normal; font-size: 11px; color: #8b7355; margin-top: 10px; text-align: right; font-weight: 400; }
        .stars { color: #d4af37; font-size: 12px; letter-spacing: 2px; }
        .footer { background: #0a0e12; color: #8b8680; padding: 30px 40px; text-align: center; font-size: 11px; font-weight: 300; }
        .footer-link { color: #d4af37; text-decoration: none; font-weight: 300; margin: 0 10px; }
    </style>
</head>
<body>
    <button class="print-button no-print" onclick="window.print()">📄 Save as PDF</button>
    <div class="container">
        <div class="header">
            <div class="monogram">AC</div>
            <h1 class="name">Amon Cheruiyot</h1>
            <p class="title">Developer, Entrepreneur & Algorithmic Trading Specialist</p>
            <div class="contact-bar">
                <div>📧 amoncheruiyothq@gmail.com</div>
                <div>📍 Eldoret, Kenya (UTC+3)</div>
                <div>💼 $20/hour</div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">Professional Summary</h2>
            <div class="divider"></div>
            <p class="about-text">
                Full-stack developer and entrepreneur with expertise in algorithmic trading systems, SaaS products, and digital tools. 
                Creator of <span class="highlight">BullingBear</span> trading journal and <span class="highlight">SheetsInsider</span> templates. 
                Maintaining <span class="highlight">100% job success</span> across Upwork and Freelancer with <span class="highlight">$16K+ in completed projects</span> 
                and <span class="highlight">7 professional certifications</span>.
            </p>
            <p class="about-text">
                Specialized in MQL4/MQL5 Expert Advisors, custom indicators, and automated trading systems for MetaTrader platforms. 
                Proficient in React, Node.js, Python, Flutter, and modern web technologies.
            </p>
        </div>
        
        <div class="stats-grid">
            <div class="stat-item"><div class="stat-value">100%</div><div class="stat-label">Job Success</div></div>
            <div class="stat-item"><div class="stat-value">$16K+</div><div class="stat-label">Total Revenue</div></div>
            <div class="stat-item"><div class="stat-value">18+</div><div class="stat-label">Projects</div></div>
            <div class="stat-item"><div class="stat-value">7</div><div class="stat-label">Certifications</div></div>
        </div>
        
        <div class="section">
            <h2 class="section-title">Client Projects</h2>
            <div class="divider"></div>
            <div class="projects-grid">
                <div class="project-card">
                    <div class="project-category">Full Development · Freelancer</div>
                    <div class="project-title">Complete MT4 Expert Advisor</div>
                    <div class="project-duration">Aug 2024</div>
                    <p class="project-desc">Comprehensive EA with advanced technical analysis, backtesting, and optimization.</p>
                    <div class="project-footer">
                        <div class="project-value">$9,655</div>
                    </div>
                </div>
                <div class="project-card">
                    <div class="project-category">Machine Learning · Upwork</div>
                    <div class="project-title">Automated Trading Bot</div>
                    <div class="project-duration">Jun 2022 - Jan 2024</div>
                    <p class="project-desc">Fully automated system with ML integration for pattern recognition.</p>
                    <div class="project-footer">
                        <div class="project-value">$4,000</div>
                    </div>
                </div>
                <div class="project-card">
                    <div class="project-category">MetaTrader 5 · Upwork</div>
                    <div class="project-title">MT5 Expert Advisor</div>
                    <div class="project-duration">Oct 2023 - Present</div>
                    <p class="project-desc">Sophisticated EA with multi-timeframe analysis and risk management.</p>
                    <div class="project-footer">
                        <div class="project-value">$600</div>
                    </div>
                </div>
                <div class="project-card">
                    <div class="project-category">MetaTrader 4 · Upwork</div>
                    <div class="project-title">MT4 Expert Advisor</div>
                    <div class="project-duration">Aug 2023 - Sep 2023</div>
                    <p class="project-desc">High-performance EA with multi-currency support.</p>
                    <div class="project-footer">
                        <div class="project-value">$400</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">Technical Skills</h2>
            <div class="divider"></div>
            <div class="skills-grid">
                <div>
                    <div class="skill-category">Trading Platforms</div>
                    <div class="skill-item">
                        <div class="skill-header"><span>MQL4</span><span>95%</span></div>
                        <div class="skill-bar"><div class="skill-fill" style="width: 95%"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-header"><span>MQL5</span><span>95%</span></div>
                        <div class="skill-bar"><div class="skill-fill" style="width: 95%"></div></div>
                    </div>
                </div>
                <div>
                    <div class="skill-category">Development</div>
                    <div class="skill-item">
                        <div class="skill-header"><span>React.js</span><span>90%</span></div>
                        <div class="skill-bar"><div class="skill-fill" style="width: 90%"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-header"><span>Python</span><span>85%</span></div>
                        <div class="skill-bar"><div class="skill-fill" style="width: 85%"></div></div>
                    </div>
                </div>
                <div>
                    <div class="skill-category">Trading Expertise</div>
                    <div class="skill-item">
                        <div class="skill-header"><span>Algorithmic Trading</span><span>95%</span></div>
                        <div class="skill-bar"><div class="skill-fill" style="width: 95%"></div></div>
                    </div>
                    <div class="skill-item">
                        <div class="skill-header"><span>Risk Management</span><span>92%</span></div>
                        <div class="skill-bar"><div class="skill-fill" style="width: 92%"></div></div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="section">
            <h2 class="section-title">Professional Certifications</h2>
            <div class="divider"></div>
            <div class="certifications-grid">
                <div class="cert-card">
                    <div class="cert-icon">🎓</div>
                    <div>
                        <div class="cert-title">Complete Python Developer in 2023</div>
                        <div class="cert-issuer">ZeroToMastery</div>
                        <div class="cert-date">Jul 2023</div>
                    </div>
                </div>
                <div class="cert-card">
                    <div class="cert-icon">🎓</div>
                    <div>
                        <div class="cert-title">Flutter Bootcamp: Zero to Mastery</div>
                        <div class="cert-issuer">ZeroToMastery</div>
                        <div class="cert-date">Aug 2023</div>
                    </div>
                </div>
                <div class="cert-card">
                    <div class="cert-icon">🎓</div>
                    <div>
                        <div class="cert-title">Excel Skills for Business Specialization</div>
                        <div class="cert-issuer">Macquarie University</div>
                        <div class="cert-date">Dec 2022</div>
                    </div>
                </div>
                <div class="cert-card">
                    <div class="cert-icon">🎓</div>
                    <div>
                        <div class="cert-title">Data Science with Python</div>
                        <div class="cert-issuer">Certification Provider</div>
                        <div class="cert-date">Dec 2021</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p>© 2026 Amon Cheruiyot · Developer, Entrepreneur & Algorithmic Trading Specialist</p>
            <p style="margin-top: 15px;">
                <a href="https://github.com/AmonCheruiyotHQ" class="footer-link">GitHub</a>
                <a href="https://www.upwork.com/freelancers/~0100bba04ce79cde7a" class="footer-link">Upwork</a>
                <a href="https://sheetsinsider.gumroad.com" class="footer-link">SheetsInsider</a>
            </p>
        </div>
    </div>
</body>
</html>
                      `);
                      pdfWindow.document.close();
                    }
                    setShowPdfModal(false);
                  }}
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-sm border font-light tracking-wide transition-all hover:translate-y-[-2px]"
                  style={{ 
                    backgroundColor: COLORS.primary,
                    borderColor: COLORS.primary,
                    color: theme === 'dark' ? '#0a0e12' : '#fafaf9'
                  }}
                >
                  <Download className="w-5 h-5" />
                  Open PDF Version
                </button>

                <p className="text-xs font-light text-center" style={{ color: COLORS.textMuted }}>
                  Opens in new tab. Click "📄 Save as PDF" button, then select "Save as PDF" in print dialog.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}