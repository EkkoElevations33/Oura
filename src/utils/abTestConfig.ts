/**
 * A/B Testing Configuration
 * 
 * This utility handles consistent A/B test variant assignment,
 * tracking, and reporting for controlled experiments.
 */
import { useMemo } from 'react';

export type TestVariant = 'A' | 'B';

/**
 * Hook to consistently assign a user to an A/B test variant
 * @param testId - Unique identifier for the test
 * @param userPercentage - Percentage of users to assign to variant A (default 50%)
 * @returns The assigned test variant ('A' or 'B')
 */
export const useABTest = (testId: string, userPercentage = 50): TestVariant => {
  return useMemo(() => {
    // Use a consistent identifier for returning users
    let userId = localStorage.getItem('user_id');
    if (!userId) {
      userId = Math.random().toString(36).substring(2, 15);
      localStorage.setItem('user_id', userId);
    }
    
    // Generate deterministic hash from userId + testId
    const hash = Array.from(userId + testId).reduce(
      (hash, char) => ((hash << 5) - hash) + char.charCodeAt(0), 0
    );
    
    // Convert hash to percentage (0-100)
    const percentage = Math.abs(hash % 100);
    
    // Determine variant based on percentage
    const variant: TestVariant = percentage < userPercentage ? 'A' : 'B';
    
    // Track impression
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as any).gtag('event', 'ab_test_impression', {
        'event_category': 'experiment',
        'event_label': testId,
        'value': variant === 'A' ? 1 : 2,
        'non_interaction': true
      });
    }
    
    return variant;
  }, [testId, userPercentage]);
};

/**
 * Track an A/B test conversion
 * @param testId - Unique identifier for the test
 * @param variant - The variant that converted
 * @param conversionType - Type of conversion (e.g., 'signup', 'purchase')
 * @param value - Optional value associated with the conversion
 */
export const trackABTestConversion = (
  testId: string,
  variant: TestVariant,
  conversionType: string,
  value?: number
): void => {
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('event', `ab_test_conversion_${conversionType}`, {
      'event_category': 'experiment',
      'event_label': testId,
      'value': variant === 'A' ? 1 : 2,
      'conversion_value': value
    });
  }
};

/**
 * Create an implementation of the A/B test
 * @param testId - Unique identifier for the test
 * @param Component - The component to render
 * @param variantAProps - Props for variant A
 * @param variantBProps - Props for variant B
 * @param userPercentage - Percentage of users to assign to variant A
 */
export function createABTest<T>(
  testId: string,
  Component: React.ComponentType<T & { testVariant?: TestVariant }>,
  variantAProps: Partial<T>,
  variantBProps: Partial<T>,
  userPercentage = 50
) {
  return (props: T) => {
    const variant = useABTest(testId, userPercentage);
    
    const variantProps = variant === 'A' ? variantAProps : variantBProps;
    
    return <Component {...props} {...variantProps} testVariant={variant} />;
  };
}

export default { useABTest, trackABTestConversion, createABTest };