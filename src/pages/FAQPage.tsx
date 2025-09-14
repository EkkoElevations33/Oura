import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle, 
  Star,
  Bot,
  Globe,
  Zap,
  Shield,
  Users,
  Calendar,
  MessageSquare,
  Rocket,
  Brain,
  Target,
  Award,
  HelpCircle
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import AnimatedHeroBackground from '../components/AnimatedHeroBackground';
import EnhancedHeadline from '../components/EnhancedHeadline';
import CallToActionButton from '../components/CallToActionButton';
import Footer from '../components/Footer';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  keywords: string[];
  relatedLinks?: Array<{
    text: string;
    href: string;
  }>;
}

interface FAQCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
}

const FAQPage: React.FC = () => {
  const navigate = useNavigate();
  const { openTrialModal, openNeuralAdvantageModal } = useModal();
  
  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [searchResults, setSearchResults] = useState<FAQItem[]>([]);
  
  // Refs
  const searchInputRef = useRef<HTMLInputElement>(null);

  // FAQ Categories
  const categories: FAQCategory[] = [
    { id: 'all', name: 'All Questions', icon: HelpCircle, color: 'purple' },
    { id: 'ai-services', name: 'AI Services', icon: Bot, color: 'blue' },
    { id: 'pricing', name: 'Pricing & Plans', icon: Target, color: 'green' },
    { id: 'implementation', name: 'Implementation', icon: Rocket, color: 'orange' },
    { id: 'technical', name: 'Technical Support', icon: Shield, color: 'red' },
    { id: 'business', name: 'Business Impact', icon: Award, color: 'amber' }
  ];

  // Comprehensive FAQ Data
  const faqData: FAQItem[] = [
    // AI Services Category
    {
      id: 'ai-chatbot-capabilities',
      question: 'What can your AI chatbot actually do for my business?',
      answer: 'Our AI chatbot provides 24/7 customer support, lead qualification, appointment scheduling, and seamless integration with your existing CRM. It can handle complex conversations, escalate to human agents when needed, and learns from every interaction to improve responses. The chatbot supports multiple languages and can be customized to match your brand voice and business processes.',
      category: 'ai-services',
      keywords: ['chatbot', 'ai', 'customer support', 'automation', 'integration'],
      relatedLinks: [
        { text: 'View AI Chatbot Features', href: '/features' },
        { text: 'See Pricing Plans', href: '/#pricing-section' }
      ]
    },
    {
      id: 'ai-receptionist-vs-human',
      question: 'How does your AI receptionist compare to hiring a human receptionist?',
      answer: 'Our AI receptionist operates 24/7 without breaks, vacation time, or sick days, handling multiple calls simultaneously. It provides consistent service quality, never forgets information, and costs 70% less than a full-time human receptionist. While it handles routine inquiries perfectly, complex situations can be seamlessly transferred to human support. The AI also provides detailed call analytics and automatically updates your CRM.',
      category: 'ai-services',
      keywords: ['receptionist', 'ai', 'human comparison', 'cost savings', '24/7'],
      relatedLinks: [
        { text: 'Compare AI vs Human Costs', href: '/#comparison' },
        { text: 'Schedule a Demo', href: '/consultation' }
      ]
    },
    {
      id: 'ai-learning-process',
      question: 'How does your AI learn about my specific business?',
      answer: 'During onboarding, we conduct a comprehensive knowledge transfer session where we collect your FAQs, service details, pricing information, and common customer scenarios. Our AI then undergoes custom training using your specific data, brand voice, and business processes. The system continues learning from real customer interactions, with our team reviewing and approving improvements to ensure accuracy and brand consistency.',
      category: 'ai-services',
      keywords: ['ai training', 'customization', 'business knowledge', 'onboarding'],
      relatedLinks: [
        { text: 'Learn About Implementation', href: '#implementation-process' }
      ]
    },
    {
      id: 'multilingual-support',
      question: 'Does your AI support multiple languages?',
      answer: 'Yes, our AI platform supports over 40 languages including Spanish, French, German, Mandarin, Japanese, and many others. The AI can detect the customer\'s preferred language automatically and respond fluently. This capability is included in our Professional and Enterprise plans, making it easy to serve diverse customer bases without hiring multilingual staff.',
      category: 'ai-services',
      keywords: ['multilingual', 'languages', 'international', 'global support'],
    },

    // Pricing & Plans Category
    {
      id: 'pricing-structure',
      question: 'How does your pricing work? Are there any hidden fees?',
      answer: 'Our pricing is completely transparent with no hidden fees. We offer three tiers: Basic ($74.99/mo for chatbot, $149.99/mo for receptionist), Professional (higher usage limits and advanced features), and Enterprise (unlimited usage with custom features). Website creation has one-time fees starting at $324.99. All monthly plans include hosting, support, and regular updates. The only additional costs might be premium integrations or custom development work, which we always discuss upfront.',
      category: 'pricing',
      keywords: ['pricing', 'hidden fees', 'transparent', 'plans', 'cost'],
      relatedLinks: [
        { text: 'View Detailed Pricing', href: '/#pricing-section' },
        { text: 'Calculate Your Savings', href: '/consultation' }
      ]
    },
    {
      id: 'free-trial-details',
      question: 'What\'s included in the free trial and how long does it last?',
      answer: 'Our 14-day free trial includes full access to all features in your selected plan with no credit card required. You can test the AI with real customers, integrate with your systems, and evaluate the results. During the trial, you receive dedicated onboarding support, training materials, and performance analytics. If you\'re not completely satisfied, simply cancel before the trial ends with no obligations.',
      category: 'pricing',
      keywords: ['free trial', '14 days', 'no credit card', 'full access'],
      relatedLinks: [
        { text: 'Start Free Trial', href: '/#pricing-section' }
      ]
    },
    {
      id: 'roi-timeframe',
      question: 'How quickly will I see return on investment (ROI)?',
      answer: 'Most clients see positive ROI within 30-60 days. Our platform typically saves businesses 15-25 hours per week in customer service tasks, while capturing leads that would otherwise be missed during off-hours. The average client reports 385% ROI within 6 months through increased efficiency, improved customer satisfaction, and new lead capture. We provide detailed analytics to track your specific ROI metrics.',
      category: 'pricing',
      keywords: ['roi', 'return on investment', 'timeframe', 'savings', 'efficiency'],
    },
    {
      id: 'contract-terms',
      question: 'Are there long-term contracts or can I cancel anytime?',
      answer: 'All our services are month-to-month with no long-term contracts required. You can cancel anytime with 30 days notice. Website development involves a one-time payment, but ongoing maintenance and hosting are optional monthly services. We believe our results speak for themselves, so we don\'t lock clients into long-term commitments.',
      category: 'pricing',
      keywords: ['contract', 'month-to-month', 'cancel', 'no commitment'],
    },

    // Implementation Category
    {
      id: 'setup-time',
      question: 'How long does it take to set up and implement your services?',
      answer: 'Our implementation process is designed for speed without compromising quality. AI chatbots and receptionists are typically live within 4 hours, including initial training and testing. Website development takes 7-14 days depending on complexity. Our streamlined onboarding process includes knowledge transfer, system integration, team training, and go-live support. We provide project timelines and milestones upfront so you know exactly what to expect.',
      category: 'implementation',
      keywords: ['setup time', 'implementation', '4 hours', 'go-live', 'timeline'],
      relatedLinks: [
        { text: 'View Implementation Process', href: '/features' }
      ]
    },
    {
      id: 'integration-existing-systems',
      question: 'Can your AI integrate with my existing CRM and business tools?',
      answer: 'Yes, our platform integrates with over 200 popular business tools including Salesforce, HubSpot, Pipedrive, Shopify, WordPress, Calendly, Zoom, and many others. We also offer custom API integrations for specialized systems. During onboarding, our technical team handles all integrations to ensure seamless data flow between your existing tools and our AI platform.',
      category: 'implementation',
      keywords: ['integration', 'crm', 'salesforce', 'hubspot', 'api', 'business tools'],
    },
    {
      id: 'training-required',
      question: 'Will my team need extensive training to use your platform?',
      answer: 'No extensive training is required. Our platform is designed for non-technical users with an intuitive dashboard for managing conversations, viewing analytics, and making updates. We provide 1-2 hour training sessions covering basic operations, and most teams are fully comfortable within their first week. We also include video tutorials, documentation, and ongoing support to ensure your team feels confident using the system.',
      category: 'implementation',
      keywords: ['training', 'user-friendly', 'dashboard', 'non-technical', 'tutorials'],
    },
    {
      id: 'data-migration',
      question: 'Can you migrate data from our current customer service platform?',
      answer: 'Yes, we can migrate customer data, conversation history, and knowledge base content from most major platforms including Zendesk, Intercom, Freshdesk, and custom systems. Our migration process preserves your historical data while ensuring GDPR compliance. We handle the technical aspects of data export, cleaning, and import so you don\'t lose any valuable customer information during the transition.',
      category: 'implementation',
      keywords: ['data migration', 'zendesk', 'intercom', 'customer data', 'gdpr'],
    },

    // Technical Support Category
    {
      id: 'uptime-reliability',
      question: 'What is your uptime guarantee and what happens if the system goes down?',
      answer: 'We guarantee 99.9% uptime with redundant systems across multiple data centers. In the rare event of service interruption, we have automatic failover systems and our technical team receives instant alerts. We provide status page updates, proactive communication, and service credits for any downtime exceeding our SLA. Our infrastructure is monitored 24/7 with enterprise-grade security and backup systems.',
      category: 'technical',
      keywords: ['uptime', '99.9%', 'reliability', 'failover', 'status page'],
      relatedLinks: [
        { text: 'View System Status', href: '#status' }
      ]
    },
    {
      id: 'data-security',
      question: 'How secure is my customer data and what compliance standards do you meet?',
      answer: 'We maintain enterprise-grade security with SOC 2 Type II certification, GDPR compliance, and quantum-resistant encryption. All data is encrypted in transit and at rest, with regular security audits and penetration testing. We follow strict access controls, maintain detailed audit logs, and never share customer data with third parties. Our infrastructure meets banking-level security standards.',
      category: 'technical',
      keywords: ['security', 'soc 2', 'gdpr', 'encryption', 'compliance', 'audit'],
    },
    {
      id: 'backup-recovery',
      question: 'What happens to my data if something goes wrong? Do you have backups?',
      answer: 'We maintain automated daily backups across geographically distributed data centers with point-in-time recovery capabilities. Your data is stored with 99.999% durability using enterprise cloud infrastructure. We can restore your system to any point within the last 30 days if needed. All backups are encrypted and tested regularly to ensure data integrity and fast recovery times.',
      category: 'technical',
      keywords: ['backup', 'recovery', 'data protection', 'durability', 'restore'],
    },
    {
      id: 'api-limitations',
      question: 'Are there any API rate limits or usage restrictions?',
      answer: 'Our API limits are designed to be generous for normal business use. Basic plans include up to 10,000 API calls per month, Professional plans include 50,000 calls, and Enterprise plans have unlimited usage. We provide detailed usage analytics and will proactively contact you if you\'re approaching limits to discuss upgrade options. Rate limits are designed to ensure system stability while accommodating business growth.',
      category: 'technical',
      keywords: ['api', 'rate limits', 'usage', 'restrictions', 'analytics'],
    },

    // Business Impact Category
    {
      id: 'business-results',
      question: 'What kind of business results can I expect from your AI solutions?',
      answer: 'Our clients typically see 385% ROI within 6 months through increased efficiency and lead capture. Common results include: 78% reduction in missed calls, 92% increase in after-hours lead capture, 67% improvement in customer satisfaction scores, and 40% reduction in customer service costs. We provide detailed analytics tracking these metrics so you can measure your specific results and optimize performance.',
      category: 'business',
      keywords: ['results', '385% roi', 'efficiency', 'lead capture', 'satisfaction'],
      relatedLinks: [
        { text: 'View Success Stories', href: '/#social-proof' },
        { text: 'See ROI Calculator', href: '/consultation' }
      ]
    },
    {
      id: 'competitor-advantage',
      question: 'How do your AI solutions give me an advantage over competitors?',
      answer: 'While competitors rely on basic chatbots or expensive human staff, our neural-powered AI provides sophisticated conversation handling, predictive customer insights, and 24/7 availability. You\'ll capture leads when competitors\' offices are closed, provide faster response times, and offer consistent service quality. Our clients often report winning business specifically because of their superior customer experience and availability.',
      category: 'business',
      keywords: ['competitive advantage', 'neural ai', 'superior service', 'lead capture'],
    },
    {
      id: 'scalability',
      question: 'Can your platform scale as my business grows?',
      answer: 'Absolutely. Our platform is designed to scale from startup to enterprise level. As your business grows, the AI automatically handles increased volume without additional staffing costs. You can easily upgrade plans, add new features, integrate additional tools, and expand to new markets or languages. Our Enterprise clients process millions of interactions monthly with consistent performance.',
      category: 'business',
      keywords: ['scalability', 'growth', 'enterprise', 'volume', 'expansion'],
    },
    {
      id: 'industry-specific',
      question: 'Do you have experience with my specific industry?',
      answer: 'We serve clients across 12+ industries including healthcare, real estate, professional services, e-commerce, SaaS, manufacturing, and financial services. Our AI can be trained on industry-specific terminology, compliance requirements, and customer scenarios. We provide industry-specific templates and best practices to ensure your AI solution addresses the unique challenges and opportunities in your field.',
      category: 'business',
      keywords: ['industry specific', 'healthcare', 'real estate', 'professional services', 'compliance'],
      relatedLinks: [
        { text: 'View Industry Solutions', href: '/features' }
      ]
    },

    // Additional Important Questions
    {
      id: 'ai-vs-human-quality',
      question: 'Can AI really provide the same quality of service as human agents?',
      answer: 'For routine inquiries, our AI often exceeds human performance with faster response times, perfect recall of information, and consistent service quality. For complex emotional situations, the AI intelligently transfers to human agents. Studies show 89% of customers are satisfied with AI-first support when implemented correctly. The key is using AI for what it does best while maintaining human oversight for nuanced situations.',
      category: 'ai-services',
      keywords: ['ai quality', 'human comparison', 'customer satisfaction', 'transfer'],
    },
    {
      id: 'customization-options',
      question: 'How much can I customize the AI to match my brand and processes?',
      answer: 'Extensive customization is available including brand voice training, custom conversation flows, personalized greetings, industry-specific responses, and visual branding for chat widgets. You can set custom business rules, escalation triggers, and integration workflows. Our Professional and Enterprise plans include white-label options where the AI appears as your own proprietary technology.',
      category: 'ai-services',
      keywords: ['customization', 'brand voice', 'conversation flows', 'white-label', 'branding'],
    },
    {
      id: 'support-availability',
      question: 'What support do you provide after implementation?',
      answer: 'We provide comprehensive ongoing support including 24/7 technical support, regular performance reviews, system optimization recommendations, and free software updates. Our support team includes AI specialists, technical engineers, and business consultants. Enterprise clients receive dedicated account managers and quarterly strategy sessions to maximize ROI and explore new opportunities.',
      category: 'technical',
      keywords: ['ongoing support', '24/7 support', 'optimization', 'account manager', 'updates'],
    },
    {
      id: 'performance-analytics',
      question: 'What kind of analytics and reporting do you provide?',
      answer: 'Our analytics dashboard provides comprehensive insights including conversation volume, response times, customer satisfaction scores, lead conversion rates, peak usage times, common inquiry types, and ROI tracking. You can generate custom reports, set up automated alerts, and export data for further analysis. We also provide monthly performance reviews with optimization recommendations.',
      category: 'technical',
      keywords: ['analytics', 'reporting', 'dashboard', 'roi tracking', 'insights'],
      relatedLinks: [
        { text: 'View Sample Dashboard', href: '/features' }
      ]
    },
    {
      id: 'business-hours-handling',
      question: 'How does the AI handle inquiries outside my business hours?',
      answer: 'The AI operates 24/7, capturing leads and providing support even when your office is closed. You can configure different response modes for business hours vs. after-hours, set up emergency escalation procedures, and customize messaging for different time zones. Many clients find their after-hours lead capture becomes a significant revenue source that pays for the entire service.',
      category: 'business',
      keywords: ['business hours', '24/7', 'after hours', 'lead capture', 'time zones'],
    },
    {
      id: 'getting-started',
      question: 'What\'s the first step to get started with your AI solutions?',
      answer: 'The best first step is scheduling a free consultation where we assess your specific needs and demonstrate how our AI can benefit your business. You can also start a 14-day free trial of any service. Our team will handle the technical setup while you focus on testing the results. We provide full onboarding support to ensure you\'re successful from day one.',
      category: 'implementation',
      keywords: ['getting started', 'consultation', 'free trial', 'onboarding', 'first step'],
      relatedLinks: [
        { text: 'Schedule Free Consultation', href: '/consultation' },
        { text: 'Start Free Trial', href: '/#pricing-section' }
      ]
    }
  ];

  // Filter FAQs based on search and category
  useEffect(() => {
    let filtered = faqData;
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    // Filter by search term
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.question.toLowerCase().includes(searchLower) ||
        item.answer.toLowerCase().includes(searchLower) ||
        item.keywords.some(keyword => keyword.toLowerCase().includes(searchLower))
      );
    }
    
    setSearchResults(filtered);
  }, [searchTerm, selectedCategory]);

  // Toggle FAQ item open/closed
  const toggleItem = (itemId: string) => {
    setOpenItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  // Expand all items
  const expandAll = () => {
    setOpenItems(searchResults.map(item => item.id));
  };

  // Collapse all items
  const collapseAll = () => {
    setOpenItems([]);
  };

  // Focus search input on mount
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  // Force scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen text-white relative overflow-hidden font-space">
      {/* Enhanced Background */}
      <AnimatedHeroBackground 
        animationType="combined"
        colorScheme="purple"
        intensity="moderate"
        speed="medium"
        interactive={true}
      />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex flex-col justify-center overflow-hidden px-4 lg:px-6 pt-24 pb-16">
        <div className="max-w-4xl mx-auto w-full z-10 text-center">
          {/* Back to Home Link */}
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center text-purple-400 mb-8 hover:text-purple-300 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Homepage
          </button>
          
          {/* Hero Content */}
          <div className="mb-12">
            <div className="inline-flex items-center px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/30">
              <HelpCircle className="w-4 h-4 mr-2 text-purple-400" />
              <span className="text-sm font-medium bg-gradient-to-r from-purple-200 to-indigo-200 bg-clip-text text-transparent">FREQUENTLY ASKED QUESTIONS</span>
            </div>
            
            <EnhancedHeadline
              tag="h1"
              effect="gradient"
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-space"
            >
              Get Instant Answers About Our AI Solutions
            </EnhancedHeadline>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about implementing AI-powered business solutions 
              that deliver <span className="text-purple-300 font-semibold">385% ROI in 6 months</span>
            </p>
            
            {/* Quick CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <CallToActionButton
                text="Talk to A.I. Strategist Now"
                phoneNumber="16614510575"
                variant="primary"
                className="cosmic-btn cosmic-glow text-lg px-8 py-4 font-bold shadow-xl"
                fullWidth={false}
              />
              
              <button 
                onClick={() => {
                  document.getElementById('faq-search')?.scrollIntoView({ behavior: 'smooth' });
                  setTimeout(() => searchInputRef.current?.focus(), 500);
                }}
                className="px-8 py-4 rounded-lg border border-purple-500/50 text-white hover:bg-purple-500/10 hover:border-purple-400 transition-all font-bold text-lg"
              >
                Browse All Questions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Search and Filter Controls */}
          <div id="faq-search" className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-6 mb-12 shadow-xl">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              {/* Search Bar */}
              <div className="relative flex-1 w-full">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-colors"
                  placeholder="Search questions or keywords..."
                  aria-label="Search FAQ"
                />
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-2 rounded-lg flex items-center text-sm font-medium transition-all ${
                        selectedCategory === category.id
                          ? 'bg-purple-500 text-white shadow-lg'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>
            
            {/* Search Results Summary */}
            <div className="mt-4 flex justify-between items-center">
              <p className="text-sm text-gray-400">
                Showing {searchResults.length} of {faqData.length} questions
                {searchTerm && ` for "${searchTerm}"`}
              </p>
              
              <div className="flex gap-2">
                <button
                  onClick={expandAll}
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Expand All
                </button>
                <span className="text-gray-500">•</span>
                <button
                  onClick={collapseAll}
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Collapse All
                </button>
              </div>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4 mb-16">
            {searchResults.length > 0 ? (
              searchResults.map((item) => {
                const isOpen = openItems.includes(item.id);
                const categoryInfo = categories.find(cat => cat.id === item.category);
                
                return (
                  <div
                    key={item.id}
                    className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/20 overflow-hidden transition-all duration-500 hover:border-purple-500/40 hover:shadow-lg"
                  >
                    {/* Question Header */}
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                    >
                      <div className="flex items-start flex-1">
                        {/* Category Icon */}
                        {categoryInfo && (
                          <div className="mr-4 mt-1">
                            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                              <categoryInfo.icon className="w-4 h-4 text-purple-400" />
                            </div>
                          </div>
                        )}
                        
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-1 pr-4">
                            {item.question}
                          </h3>
                          {/* Category Badge */}
                          {categoryInfo && (
                            <span className="inline-block px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30">
                              {categoryInfo.name}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Toggle Icon */}
                      <div className="ml-4 flex-shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-purple-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-purple-400" />
                        )}
                      </div>
                    </button>
                    
                    {/* Answer Content */}
                    <div
                      id={`faq-answer-${item.id}`}
                      className={`overflow-hidden transition-all duration-500 ${
                        isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-6 pb-6 pt-0">
                        <div className="border-t border-purple-500/20 pt-4">
                          <p className="text-gray-300 leading-relaxed mb-4">
                            {item.answer}
                          </p>
                          
                          {/* Related Links */}
                          {item.relatedLinks && item.relatedLinks.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-purple-500/10">
                              <p className="text-sm font-medium text-purple-300 mb-2">Related Resources:</p>
                              <div className="flex flex-wrap gap-2">
                                {item.relatedLinks.map((link, index) => (
                                  <a
                                    key={index}
                                    href={link.href}
                                    className="inline-flex items-center text-sm text-purple-400 hover:text-purple-300 underline transition-colors"
                                  >
                                    {link.text}
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/20">
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Results Found</h3>
                <p className="text-gray-400 mb-4">
                  We couldn't find any questions matching "{searchTerm}"
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white transition-colors"
                >
                  Show All Questions
                </button>
              </div>
            )}
          </div>

          {/* Still Have Questions CTA */}
          <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-xl rounded-xl border border-purple-500/30 p-8 text-center shadow-xl">
            <div className="mb-6">
              <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-3xl font-bold mb-4 cosmic-gradient-text">Still Have Questions?</h3>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Our A.I. strategist is available 24/7 to provide personalized answers 
                and help you determine the best solution for your business needs.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <CallToActionButton
                text="Talk to A.I. Strategist"
                phoneNumber="16614510575"
                variant="primary"
                className="cosmic-btn cosmic-glow text-lg px-8 py-4 font-bold"
                fullWidth={false}
              />
              
              <button 
                onClick={() => navigate('/consultation')}
                className="px-8 py-4 rounded-lg border border-purple-500/50 text-white hover:bg-purple-500/10 hover:border-purple-400 transition-all font-medium text-lg"
              >
                <Calendar className="mr-2 h-5 w-5 inline" />
                Schedule Free Consultation
              </button>
              
              <button 
                onClick={openTrialModal}
                className="px-8 py-4 rounded-lg border border-green-500/50 text-green-300 hover:bg-green-500/10 hover:border-green-400 transition-all font-medium text-lg"
              >
                <Rocket className="mr-2 h-5 w-5 inline" />
                View Pricing Plans
              </button>
            </div>
            
            {/* Contact Methods */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg border border-purple-500/20">
                <Phone className="w-6 h-6 text-purple-400 mb-2" />
                <h4 className="font-semibold text-white mb-1">Call Directly</h4>
                <p className="text-sm text-gray-300 text-center">Get immediate answers from our A.I. strategist</p>
                <a href="tel:16614510575" className="text-purple-400 hover:text-purple-300 transition-colors mt-2">
                  (661) 451-0575
                </a>
              </div>
              
              <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg border border-purple-500/20">
                <Calendar className="w-6 h-6 text-purple-400 mb-2" />
                <h4 className="font-semibold text-white mb-1">Book a Consultation</h4>
                <p className="text-sm text-gray-300 text-center">Detailed discussion about your specific needs</p>
                <button 
                  onClick={() => navigate('/consultation')}
                  className="text-purple-400 hover:text-purple-300 transition-colors mt-2"
                >
                  Schedule Now
                </button>
              </div>
              
              <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg border border-purple-500/20">
                <Star className="w-6 h-6 text-purple-400 mb-2" />
                <h4 className="font-semibold text-white mb-1">Request Quote</h4>
                <p className="text-sm text-gray-300 text-center">Get custom pricing for your business</p>
                <button 
                  onClick={() => navigate('/consultation')}
                  className="text-purple-400 hover:text-purple-300 transition-colors mt-2"
                >
                  Get Quote
                </button>
              </div>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-1 text-green-400" />
                <span>5-minute response time</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-4 h-4 mr-1 text-green-400" />
                <span>100% satisfaction guarantee</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-1 text-green-400" />
                <span>250+ happy clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqData.map(item => ({
              "@type": "Question",
              "name": item.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
              }
            }))
          })
        }}
      />
    </div>
  );
};

export default FAQPage;