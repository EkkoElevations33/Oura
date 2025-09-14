import React, { useEffect, useRef } from 'react';
import { Shield, Lock, CheckCircle, AlertCircle, FileCheck, Clock, Globe, Award, Zap, FileText, ChevronRight, Globe2 } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useModal } from '../context/ModalContext';

const SecurityFooter: React.FC = () => {
  const { openTrialModal } = useModal();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  // Ref for the gradient animation
  const gradientRef = useRef<HTMLDivElement>(null);

  // Animate the gradient when in view
  useEffect(() => {
    if (inView && gradientRef.current) {
      gradientRef.current.classList.add('animate-pulse');
    }
  }, [inView]);

  return (
    <>
      <footer ref={ref} id="security-footer" className="py-20 px-4 relative overflow-hidden">
        {/* Background elements */}
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Text container - completely empty now */}
          <div className="text-center">
            {/* Footer links div removed as requested */}
          </div>
        </div>
      </footer>
    </>
  );
};

export default SecurityFooter;