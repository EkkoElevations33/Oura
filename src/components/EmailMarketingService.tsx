import React from 'react';
import { Mail, CheckCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useModal } from '../context/ModalContext';
import EnhancedServicesModal from './EnhancedServicesModal';

const EmailMarketingService: React.FC = () => {
  const { openTrialModal } = useModal();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const handleStartNow = () => {
    setIsModalOpen(true);
  };
  
  return (
    <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/20 backdrop-blur-md rounded-xl overflow-hidden border border-blue-500/30 transition-all duration-500 hover:border-blue-500/50 hover:translate-y-[-5px] hover:shadow-xl relative">
      {/* Bonus Badge */}
      <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-bold px-4 py-1 rounded-bl-lg shadow-lg">
        BONUS SERVICE
      </div>
      
      <div className="p-6 pt-10">
        <div className="flex items-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-600/30 flex items-center justify-center mr-4">
            <Mail className="w-7 h-7 text-blue-400" />
          </div>
          <h3 className="text-2xl font-bold text-white">Email Marketing Monetization</h3>
        </div>
        
        <p className="text-gray-300 mb-6 leading-relaxed">
          Turn your inspection expertise into recurring revenue with our specialized email marketing system for property inspectors. Our AI-powered platform creates targeted campaigns that generate leads, upsell services, and build profitable partnerships.
        </p>
        
        <ul className="space-y-3 mb-6">
          <li className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
            <span className="text-gray-300">Automated inspection follow-ups with service upsells</span>
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
            <div className="text-gray-300">
              <div className="font-medium text-teal-300 mb-1">Strategic Real Estate Partnerships</div>
              <p className="text-sm mb-2">Build lucrative realtor relationships with our comprehensive partnership system featuring:</p>
              <ul className="text-xs space-y-1.5 pl-1">
                <li className="flex items-start">
                  <div className="w-1 h-1 rounded-full bg-teal-400 mt-1.5 mr-2 flex-shrink-0"></div>
                  <span>Automated commission tracking & transparent payment systems</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1 h-1 rounded-full bg-teal-400 mt-1.5 mr-2 flex-shrink-0"></div>
                  <span>Digital collaboration portal with joint marketing tools</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1 h-1 rounded-full bg-teal-400 mt-1.5 mr-2 flex-shrink-0"></div>
                  <span>Compliant referral agreements & real-time performance tracking</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1 h-1 rounded-full bg-teal-400 mt-1.5 mr-2 flex-shrink-0"></div>
                  <span>Agent networking events & co-marketing opportunities</span>
                </li>
              </ul>
              <div className="mt-2 text-xs px-2 py-1 rounded bg-teal-500/10 inline-block border border-teal-500/20">
                Avg. partnership revenue increase: 215%
              </div>
            </div>
          </li>
          <li className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
            <span className="text-gray-300">Seasonal promotion templates with 62% conversion</span>
          </li>
        </ul>
        
        <div className="mt-auto">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-white font-bold">
                $349.99/mo
              </div>
              <div className="text-teal-300 text-sm">
                Bundle with any core service for 20% off
              </div>
            </div>
            <button
              onClick={handleStartNow}
              className="py-3 px-5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg text-white flex items-center transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40"
            >
              Start Now
              <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Enhanced Services Modal */}
      <EnhancedServicesModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceType="Email Marketing Monetization"
      />
    </div>
  );
};

export default EmailMarketingService;