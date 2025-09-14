import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Check, Download, Calendar, Clock, MessageSquare, Shield, Star, Award } from 'lucide-react';
import { MakeWebhookPayload } from '../utils/makeWebhook';
import EnhancedHeadline from '../components/EnhancedHeadline';
import SparkleEffect from '../components/animations/SparkleEffect';
import { playSound } from '../utils/sound';

interface LocationState {
  orderDetails?: MakeWebhookPayload & {
    transaction_id: string;
  };
}

const OrderConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;
  const [animationComplete, setAnimationComplete] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const checkmarkRef = useRef<HTMLDivElement>(null);

  // Animation states
  const [showSparkles, setShowSparkles] = useState(false);

  // Redirect if no order details are found
  useEffect(() => {
    if (!state || !state.orderDetails) {
      navigate('/', { replace: true });
    }
  }, [state, navigate]);

  // Trigger animations and sound effects on mount
  useEffect(() => {
    if (state && state.orderDetails) {
      // Play success sound
      playSound('SUCCESS', 0.4);
      
      // Show sparkles after a short delay
      setTimeout(() => {
        setShowSparkles(true);
      }, 300);
      
      // Mark animation as complete after sparkles are done
      setTimeout(() => {
        setAnimationComplete(true);
      }, 2800);
    }
  }, [state]);

  // Format date
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  // Format payment method for display
  const formatPaymentMethod = (paymentMethod: string | undefined) => {
    if (!paymentMethod) return 'Not specified';
    
    if (paymentMethod.includes('crypto-bitcoin')) return 'Bitcoin';
    if (paymentMethod.includes('crypto-solana')) return 'Solana';
    if (paymentMethod.includes('card')) return 'Credit Card';
    if (paymentMethod.includes('cashapp')) return 'CashApp';
    if (paymentMethod.includes('applepay')) return 'Apple Pay';
    
    return paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1);
  };

  if (!state || !state.orderDetails) {
    return null;
  }

  const { orderDetails } = state;

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl relative min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        <div className="absolute top-1/4 -right-40 w-80 h-80 bg-purple-500/10 rounded-full filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/3 -left-20 w-60 h-60 bg-indigo-500/10 rounded-full filter blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Sparkle Effect */}
      <SparkleEffect 
        containerRef={contentRef} 
        active={showSparkles} 
        count={50}
        duration={2.5}
        colors={['#ffffff', '#ffd700', '#ffcc00', '#a855f7']}
      />
      
      {/* Header */}
      <div ref={contentRef} className="relative z-10 mb-12 text-center">
        {/* Success Checkmark Icon with Pulsing Animation */}
        <div ref={checkmarkRef} className="relative mx-auto mb-6">
          {/* Outer ring with gradient glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 animate-pulse opacity-50 blur-xl" style={{ transform: 'scale(1.5)' }}></div>
          
          {/* Middle glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 opacity-70 blur-md"></div>
          
          {/* Main circle */}
          <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center shadow-xl animate-bounce-subtle">
            <Check className="w-12 h-12 text-white filter drop-shadow-glow" />
          </div>
        </div>
        
        <EnhancedHeadline 
          tag="h1"
          effect="gradient"
          className="text-3xl md:text-5xl mb-4 animate-fadeUp"
          style={{ animationDelay: '0.2s' }}
        >
          Order Successfully Confirmed!
        </EnhancedHeadline>
        
        <div className="animate-fadeUp" style={{ animationDelay: '0.4s' }}>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg mb-6 leading-relaxed">
            Thank you for your order! Your strategic business transformation begins now.
            Our expert team will contact you in the next 5 minutes to begin the implementation process.
          </p>
          
          <div className="mt-6 text-gray-300 animate-fadeUp" style={{ animationDelay: '0.6s' }}>
            <p>Order Confirmation: <span className="text-white font-semibold tracking-wider">{orderDetails.transaction_id}</span></p>
            <p>Placed on: <span className="text-white font-medium">{formatDate(orderDetails.submission_date)}</span></p>
          </div>
        </div>
        
        {/* Award Badge */}
        <div className="mt-8 inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 animate-fadeUp" style={{ animationDelay: '0.8s' }}>
          <Award className="w-4 h-4 mr-2 text-amber-400" />
          <span className="text-sm font-medium text-amber-300">Elite Client Status Activated</span>
        </div>
      </div>
      
      {/* Order Details with Card Hover Effects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        <div className="lg:col-span-8 space-y-6 animate-fadeUp" style={{ animationDelay: '0.6s' }}>
          <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-md rounded-xl border border-purple-500/20 p-6 mb-8 shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:border-purple-500/30 group">
            {/* Card shine effect */}
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              <div className="card-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            <div className="relative">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <Star className="w-5 h-5 text-amber-400 mr-2" />
                Order Details
              </h2>
              
              <div className="mb-6 space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-800 group-hover:border-purple-500/20 transition-colors">
                  <div className="font-medium text-gray-300">Service</div>
                  <div className="font-bold text-white">{orderDetails.service_type}</div>
                </div>
                
                <div className="flex justify-between py-3 border-b border-gray-800 group-hover:border-purple-500/20 transition-colors">
                  <div className="font-medium text-gray-300">Plan</div>
                  <div className="font-bold text-white">{orderDetails.selected_plan}</div>
                </div>
                
                <div className="flex justify-between py-3 border-b border-gray-800 group-hover:border-purple-500/20 transition-colors">
                  <div className="font-medium text-gray-300">Price</div>
                  <div className="font-bold text-green-400">{orderDetails.price}</div>
                </div>
                
                <div className="flex justify-between py-3 border-b border-gray-800 group-hover:border-purple-500/20 transition-colors">
                  <div className="font-medium text-gray-300">Payment Method</div>
                  <div className="font-bold text-white">{formatPaymentMethod(orderDetails.payment_method)}</div>
                </div>
              </div>
              
              {orderDetails.additional_requirements && (
                <div className="mt-6 animate-fadeUp" style={{ animationDelay: '0.8s' }}>
                  <h3 className="font-medium mb-2 text-purple-300">Additional Requirements:</h3>
                  <div className="text-gray-200 bg-white/5 p-4 rounded-lg border border-purple-500/10">
                    {orderDetails.additional_requirements}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-md rounded-xl border border-purple-500/20 p-6 shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:border-purple-500/30 group animate-fadeUp" style={{ animationDelay: '0.7s' }}>
            {/* Card shine effect */}
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              <div className="card-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            <div className="relative">
              <h2 className="text-2xl font-semibold mb-6 flex items-center">
                <Shield className="w-5 h-5 text-purple-400 mr-2" />
                Customer Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <h3 className="font-medium mb-2 text-purple-300">Contact Details</h3>
                  <p className="text-gray-200 font-medium">{orderDetails.customer_name}</p>
                  <p className="text-gray-300">{orderDetails.customer_email}</p>
                  <p className="text-gray-300">{orderDetails.customer_phone}</p>
                </div>
                
                <div className="space-y-1">
                  <h3 className="font-medium mb-2 text-purple-300">Location</h3>
                  <p className="text-gray-200">{orderDetails.city}, {orderDetails.state}</p>
                  <p className="text-gray-300">{orderDetails.country}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-4 animate-fadeUp" style={{ animationDelay: '0.8s' }}>
          <div className="bg-gradient-to-br from-background-dark/95 to-purple-900/10 backdrop-blur-md rounded-xl border border-purple-500/20 p-6 sticky top-8 shadow-xl">
            <h2 className="text-2xl font-semibold mb-6 cosmic-gradient-text">What's Next</h2>
            
            <div className="space-y-5">
              <div className="transition-transform hover:translate-y-[-2px] duration-300">
                <div className="flex p-4 rounded-lg bg-gradient-to-br from-white/5 to-white/0 hover:from-purple-500/10 hover:to-white/5 border border-white/5 hover:border-purple-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock className="w-5 h-5 text-green-400" />
                  </div>
                  
                  <div>
                    <h3 className="font-bold mb-1 text-white">Fast Response</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Our team will contact you within 5 minutes to begin your implementation.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="transition-transform hover:translate-y-[-2px] duration-300">
                <div className="flex p-4 rounded-lg bg-gradient-to-br from-white/5 to-white/0 hover:from-purple-500/10 hover:to-white/5 border border-white/5 hover:border-purple-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <Calendar className="w-5 h-5 text-blue-400" />
                  </div>
                  
                  <div>
                    <h3 className="font-bold mb-1 text-white">Strategic Onboarding</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Your personal implementation specialist will prepare your tailored onboarding plan.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="transition-transform hover:translate-y-[-2px] duration-300">
                <div className="flex p-4 rounded-lg bg-gradient-to-br from-white/5 to-white/0 hover:from-purple-500/10 hover:to-white/5 border border-white/5 hover:border-purple-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/20 to-indigo-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-purple-400" />
                  </div>
                  
                  <div>
                    <h3 className="font-bold mb-1 text-white">Priority Support</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      You now have elite access to our 24/7 priority support team.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 space-y-3">
              <button 
                onClick={() => navigate('/')} 
                className="cosmic-btn w-full py-4 flex items-center justify-center transition-all duration-300 hover:scale-[1.02]"
              >
                Return to Homepage
              </button>
              
              <button 
                onClick={() => window.print()} 
                className="cosmic-btn-secondary w-full py-3 flex items-center justify-center"
              >
                <Download size={16} className="mr-2" />
                Print Receipt
              </button>
              
              {/* Return Link */}
              <button 
                onClick={() => navigate(-1)}
                className="w-full mt-6 flex items-center justify-center text-gray-400 hover:text-purple-400 transition-colors"
              >
                <ArrowLeft size={14} className="mr-1" />
                <span className="text-sm">Back to previous page</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;