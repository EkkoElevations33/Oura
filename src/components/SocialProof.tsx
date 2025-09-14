import React from 'react';
import { Star, CheckCircle, Award, Shield, FileText, TrendingUp, Clock, MessageSquare, Rocket } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import EnhancedHeadline from './EnhancedHeadline';

interface TestimonialProps {
  quote: string;
  author: string;
  title: string;
  company: string;
  logo?: string;
  image?: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ quote, author, title, company, logo, image }) => {
  return (
    <div className="bg-white/5 rounded-xl p-6 border border-purple-500/20 h-full">
      <div className="mb-4 flex justify-between items-start">
        {logo ? (
          <img src={logo} alt={company} className="h-8" />
        ) : (
          <div className="font-bold text-lg">{company}</div>
        )}
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
          ))}
        </div>
      </div>
      
      <blockquote className="mb-4 text-gray-200 italic leading-relaxed">"{quote}"</blockquote>
      
      <div className="flex items-center mt-6">
        {image && (
          <img src={image} alt={author} className="w-12 h-12 rounded-full mr-4 object-cover" />
        )}
        <div>
          <div className="font-semibold text-white">{author}</div>
          <div className="text-sm text-gray-400">{title}</div>
        </div>
      </div>
    </div>
  );
};

interface ExpertEndorsementProps {
  quote: string;
  author: string;
  title: string;
  organization: string;
  credentials: string;
  image?: string;
}

const ExpertEndorsement: React.FC<ExpertEndorsementProps> = ({ 
  quote, author, title, organization, credentials, image 
}) => {
  return (
    <div className="bg-white/5 rounded-xl p-6 border border-purple-500/20">
      <div className="flex items-start mb-4">
        {image && (
          <img src={image} alt={author} className="w-16 h-16 rounded-full mr-4 object-cover" />
        )}
        <div>
          <div className="font-bold text-lg">{author}</div>
          <div className="text-purple-400">{title}</div>
          <div className="text-sm text-gray-400">{organization}</div>
          <div className="text-xs text-gray-500 mt-1">{credentials}</div>
        </div>
      </div>
      
      <blockquote className="text-gray-200 italic leading-relaxed">"{quote}"</blockquote>
    </div>
  );
};

interface MetricCardProps {
  value: string;
  label: string;
  icon: React.ElementType;
  subtext?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ value, label, icon: Icon, subtext }) => {
  return (
    <div className="bg-white/5 rounded-xl p-6 border border-purple-500/20 text-center">
      <Icon size={24} className="mx-auto mb-2 text-purple-500" />
      <div className="text-3xl font-bold mb-1 text-white">{value}</div>
      <div className="text-sm font-medium text-purple-300">{label}</div>
      {subtext && <div className="text-xs text-gray-400 mt-1">{subtext}</div>}
    </div>
  );
};

const SocialProof: React.FC = () => {
  const { openTrialModal } = useModal();
  
  return (
    <section id="social-proof" className="py-20 px-4 bg-background-light/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <EnhancedHeadline 
            tag="h2"
            effect="glitch"
            className="text-4xl font-bold mb-4"
          >
            Leadership Validation & Metrics
          </EnhancedHeadline>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Join the exclusive network of forward-thinking organizations leveraging quantum intelligence to reshape industry standards and achieve unprecedented market dominance.
          </p>
        </div>
        
        {/* Success Metrics Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold mb-8 text-center">Performance Excellence Metrics</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard 
              value="385%" 
              label="ROI Achievement" 
              icon={TrendingUp}
              subtext="Validated performance across diverse industries" 
            />
            <MetricCard 
              value="3.2M+" 
              label="Daily Transactions Processed" 
              icon={Shield}
              subtext="With quantum-secure encryption protocol" 
            />
            <MetricCard 
              value="42%" 
              label="Conversion Enhancement" 
              icon={TrendingUp}
              subtext="Compared to traditional engagement frameworks" 
            />
            <MetricCard 
              value="4.2 hrs" 
              label="Deployment Velocity" 
              icon={Clock}
              subtext="Versus industry standard of 6+ weeks" 
            />
          </div>
        </div>
        
        {/* Client Testimonials Section */}
        <div className="mb-20">
          <div className="flex justify-between items-center mb-8">
            <EnhancedHeadline 
              tag="h3"
              effect="gradient"
              className="text-2xl font-bold"
            >
              Executive Testimonials
            </EnhancedHeadline>
            <div className="flex items-center">
              <span className="text-sm text-purple-300 mr-2">Independently Verified</span>
              <CheckCircle size={16} className="text-purple-400" />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Testimonial 
              quote="The implementation of this quantum intelligence framework has fundamentally transformed our strategic operations. The precision of the predictive insights has secured our position as the dominant force in a highly competitive marketplace."
              author="Dr. Alexandra Chen"
              title="Chief Innovation Officer"
              company="Quantum Dynamics"
              image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
            />
            <Testimonial 
              quote="After evaluating numerous enterprise AI platforms, this solution stands apart with its unparalleled processing capabilities and intuitive integration. Our investment yielded a 215% return within the first quarter, dramatically outperforming all projections."
              author="Marcus Blackwell"
              title="Director of Technology"
              company="Nexus Global"
              image="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
            />
            <Testimonial 
              quote="The integration was seamless and the dedicated implementation team ensured our specific requirements were met with precision. This partnership has been instrumental in securing our market leadership position and has exceeded our most optimistic projections."
              author="Sophia Nakamura"
              title="VP of Digital Strategy"
              company="Meridian Enterprises"
              image="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
            />
          </div>
          
          <div className="mt-12 text-center">
            <button 
              onClick={openTrialModal}
              className="cosmic-btn cosmic-glow text-lg px-10 py-4 font-bold transition-all duration-300 hover:scale-105 flex items-center mx-auto"
            >
              <Rocket className="mr-3 h-5 w-5" />
              Initiate Your Strategic Transformation
            </button>
          </div>
        </div>
        
        {/* Expert Endorsements Section */}
        <div className="mb-20">
          <EnhancedHeadline 
            tag="h3"
            effect="glitch"
            className="text-2xl font-bold mb-8"
          >
            Industry Authority Endorsements
          </EnhancedHeadline>
          
          <div className="grid md:grid-cols-2 gap-6">
            <ExpertEndorsement 
              quote="This platform represents the vanguard of AI-driven business transformation. Their architectural approach to integration and scalability creates a competitive moat that is unmatched in today's market environment."
              author="Dr. Emily Chang"
              title="AI Research Director"
              organization="Technology Institute of America"
              credentials="Ph.D. in Computational Intelligence, Author of 'The Future of Business AI'"
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
            />
            <ExpertEndorsement 
              quote="Having analyzed dozens of enterprise intelligence platforms, this solution consistently delivers exceptional performance across both technological capabilities and measurable business value metrics that exceed industry benchmarks."
              author="James Wilson"
              title="Senior Industry Analyst"
              organization="Global Research Group"
              credentials="Former CTO, 20+ years in enterprise technology"
              image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=80"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;