import React, { useEffect, useState } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const DataProcessingVisual: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const [progress, setProgress] = useState(0);
  const [showComparison, setShowComparison] = useState(false);
  
  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setShowComparison(true);
      }, 1000);
      
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 30);
      
      return () => {
        clearTimeout(timer);
        clearInterval(interval);
      };
    }
  }, [inView]);
  
  return (
    <div ref={ref} className="data-processing-visual">
      <div className="relative bg-white/5 rounded-xl p-6 border border-purple-500/20">
        <h4 className="text-lg font-bold mb-6 text-center">Data Processing Comparison</h4>
        
        <div className="grid grid-cols-2 gap-8">
          <div className="traditional-system">
            <div className="text-center mb-4">
              <h5 className="text-base font-semibold text-gray-300">Traditional System</h5>
              <div className="text-3xl font-bold text-red-400 mt-2">3 Days</div>
            </div>
            
            <div className="processing-visualization">
              <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-400/50 rounded-full"
                  style={{ width: inView ? '100%' : '0%', transition: 'width 72s linear' }}
                ></div>
              </div>
              
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>Start</span>
                <span className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  72 hours
                </span>
              </div>
            </div>
          </div>
          
          <div className="ai-system">
            <div className="text-center mb-4">
              <h5 className="text-base font-semibold text-gray-300">Our AI Platform</h5>
              <div className="text-3xl font-bold text-green-400 mt-2">4 Hours</div>
            </div>
            
            <div className="processing-visualization">
              <div className="h-4 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-400/50 rounded-full"
                  style={{ width: `${progress}%`, transition: 'width 0.3s ease-out' }}
                ></div>
              </div>
              
              <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>Start</span>
                <span className="flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  4 hours
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {showComparison && (
          <div className="comparison-result mt-8 p-4 bg-purple-900/20 rounded-lg border border-purple-500/20 text-center animate-fadeIn">
            <div className="text-xl font-bold mb-2">89% Time Reduction</div>
            <p className="text-sm text-gray-300">Process that used to take days now completes in hours</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataProcessingVisual;