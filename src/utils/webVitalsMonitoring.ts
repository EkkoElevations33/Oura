/**
 * Core Web Vitals and Performance Monitoring
 * 
 * This module provides utilities for measuring, tracking, and reporting
 * Core Web Vitals and other performance metrics.
 */
import { getCLS, getFID, getLCP, getTTFB, getFCP, Metric } from 'web-vitals';

/**
 * Types of metrics that can be reported
 */
type MetricName = 'CLS' | 'FID' | 'LCP' | 'TTFB' | 'FCP' | 'INP';

/**
 * Custom metric handler type
 */
type MetricHandler = (metric: Metric) => void;

/**
 * Report Web Vitals to a specified callback
 * @param onPerfEntry - Callback function to handle the metrics
 */
export const reportWebVitals = (onPerfEntry?: MetricHandler) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    // Core Web Vitals
    getCLS(onPerfEntry);
    getFID(onPerfEntry);
    getLCP(onPerfEntry);
    
    // Additional metrics
    getTTFB(onPerfEntry);
    getFCP(onPerfEntry);
  }
};

/**
 * Format metric values for display
 * @param name - Metric name
 * @param value - Metric value
 * @returns Formatted value with units
 */
export const formatMetricValue = (name: MetricName, value: number): string => {
  if (name === 'CLS') {
    return value.toFixed(3); // CLS has no units
  }
  return `${Math.round(value)}ms`; // All other metrics are in milliseconds
};

/**
 * Rate the performance of a metric as good, needs improvement, or poor
 * Based on Web Vitals thresholds: https://web.dev/vitals/
 * @param name - Metric name
 * @param value - Metric value
 * @returns Performance rating
 */
export const rateMetricPerformance = (name: MetricName, value: number): 'good' | 'needs-improvement' | 'poor' => {
  switch (name) {
    case 'LCP':
      return value <= 2500 ? 'good' : value <= 4000 ? 'needs-improvement' : 'poor';
    case 'FID':
      return value <= 100 ? 'good' : value <= 300 ? 'needs-improvement' : 'poor';
    case 'CLS':
      return value <= 0.1 ? 'good' : value <= 0.25 ? 'needs-improvement' : 'poor';
    case 'TTFB':
      return value <= 500 ? 'good' : value <= 1000 ? 'needs-improvement' : 'poor';
    case 'FCP':
      return value <= 1800 ? 'good' : value <= 3000 ? 'needs-improvement' : 'poor';
    case 'INP':
      return value <= 200 ? 'good' : value <= 500 ? 'needs-improvement' : 'poor';
    default:
      return 'needs-improvement';
  }
};

/**
 * Initialize Web Vitals reporting to Google Analytics
 */
export const initWebVitalsReporting = () => {
  // Report all metrics to console in development
  if (import.meta.env.DEV) {
    reportWebVitals((metric) => {
      const { name, value, delta } = metric;
      const rating = rateMetricPerformance(name as MetricName, value);
      
      // Use different console styling based on performance rating
      const styles = {
        good: 'color: green; font-weight: bold;',
        'needs-improvement': 'color: orange; font-weight: bold;',
        poor: 'color: red; font-weight: bold;'
      };
      
      console.log(
        `%c${name}: ${formatMetricValue(name as MetricName, value)} (${rating})`,
        styles[rating]
      );
    });
  }
  
  // Send to analytics in production
  if (import.meta.env.PROD) {
    reportWebVitals((metric) => {
      const { id, name, value, delta } = metric;
      
      // Report to Google Analytics 4
      if (typeof window !== 'undefined' && 'gtag' in window) {
        (window as any).gtag('event', name, {
          event_category: 'Web Vitals',
          event_label: id,
          value: Math.round(name === 'CLS' ? value * 1000 : value), // Normalize CLS
          non_interaction: true, // Avoid affecting bounce rate
        });
      }
    });
  }
};

/**
 * Logger for debugging performance issues
 * @param message - Log message
 * @param data - Optional data to log
 */
export const performanceLog = (message: string, data?: any) => {
  if (import.meta.env.DEV) {
    console.log(
      `%c[PERF] ${message}`, 
      'color: #9333EA; font-weight: bold;', 
      data || ''
    );
  }
};

/**
 * Mark a performance milestone using the Performance API
 * @param markName - Name of the performance mark
 */
export const markPerformanceMilestone = (markName: string) => {
  if (typeof performance !== 'undefined' && performance.mark) {
    performance.mark(markName);
  }
};

/**
 * Measure time between two performance marks
 * @param measureName - Name for the measurement
 * @param startMark - Starting mark name
 * @param endMark - Ending mark name
 * @returns Duration in milliseconds (or undefined if not supported)
 */
export const measurePerformance = (
  measureName: string,
  startMark: string,
  endMark: string
): number | undefined => {
  if (typeof performance === 'undefined' || !performance.measure) {
    return undefined;
  }
  
  try {
    performance.measure(measureName, startMark, endMark);
    const entries = performance.getEntriesByName(measureName, 'measure');
    if (entries.length > 0) {
      return entries[0].duration;
    }
  } catch (error) {
    console.error('Error measuring performance:', error);
  }
  
  return undefined;
};

export default {
  reportWebVitals,
  initWebVitalsReporting,
  formatMetricValue,
  rateMetricPerformance,
  performanceLog,
  markPerformanceMilestone,
  measurePerformance
};