import React from 'react';
import { useABTest } from '../utils/abTestConfig';
import NewsletterSignup from './NewsletterSignup';

interface NewsletterABTestProps {
  variant?: 'dark' | 'light';
  onSubmit?: (email: string, variant: 'A' | 'B') => Promise<void>;
  onClose?: () => void;
  isFloating?: boolean;
}

/**
 * A/B test implementation of the newsletter signup component
 * Automatically assigns users to variant A or B consistently
 */
export const NewsletterABTest: React.FC<NewsletterABTestProps> = ({
  variant = 'dark',
  onSubmit,
  onClose,
  isFloating = false
}) => {
  // Get the A/B test variant
  const testVariant = useABTest('newsletter_signup_may2025');
  
  return (
    <NewsletterSignup 
      variant={variant}
      testVariant={testVariant}
      headlineA="Get 10% Off Your First Purchase + Exclusive Member Benefits"
      ctaTextA="Claim My 10% Discount"
      headlineB="Join EkkoElevations Insiders Today"
      ctaTextB="Join & Save 10% Today"
      onSubmit={onSubmit}
      onClose={onClose}
      isFloating={isFloating}
    />
  );
};

export default NewsletterABTest;