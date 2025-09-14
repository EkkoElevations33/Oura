/**
 * Image Optimization Utilities
 * 
 * Provides functions for image loading optimization, lazy loading,
 * and responsive image handling to improve Core Web Vitals.
 */

/**
 * Options for generating image srcset
 */
interface SrcSetOptions {
  src: string;
  widths: number[];
  format?: 'webp' | 'avif' | 'jpeg' | 'png' | 'original';
  quality?: number;
}

/**
 * Check if the browser supports a specific image format
 * @param format - The image format to check
 * @returns Promise that resolves to a boolean indicating support
 */
export const supportsImageFormat = async (format: 'webp' | 'avif'): Promise<boolean> => {
  if (typeof window === 'undefined') return false;
  
  // For server-side rendering, assume no support
  if (typeof document === 'undefined') return false;
  
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    
    // Test image with the format
    if (format === 'webp') {
      image.src = 'data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==';
    } else if (format === 'avif') {
      image.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK';
    }
  });
};

/**
 * Generate a full srcset attribute for responsive images
 * @param options - Configuration options
 * @returns Formatted srcset attribute string
 */
export const generateSrcSet = async (options: SrcSetOptions): Promise<string> => {
  const { src, widths, format = 'original', quality = 80 } = options;
  
  // If we're using the original format, just return the sizes without changing extension
  if (format === 'original') {
    return widths
      .map(width => `${src}?w=${width}&q=${quality} ${width}w`)
      .join(', ');
  }
  
  // For specific formats, check support and generate the appropriate URLs
  // This assumes your CDN or image processor supports format conversion via URL parameters
  
  // For production use, you would integrate with your actual image optimization service
  // This is a simple example that assumes URLs like: image.jpg?w=500&f=webp&q=80
  return widths
    .map(width => `${src}?w=${width}&f=${format}&q=${quality} ${width}w`)
    .join(', ');
};

/**
 * Extract the LCP (Largest Contentful Paint) element from the page
 * Useful for diagnosing which element needs optimization
 * @returns The LCP element or null if not found
 */
export const getLCPElement = (): HTMLElement | null => {
  if (typeof document === 'undefined') return null;
  
  // Look for elements with data-lcp attribute
  const markedElements = document.querySelectorAll('[data-lcp="true"]');
  if (markedElements.length > 0) {
    return markedElements[0] as HTMLElement;
  }
  
  // Common LCP candidates
  const candidates = [
    // Hero images
    document.querySelector('.hero-image img'),
    
    // Large hero text
    document.querySelector('h1'),
    
    // Main background image via computed style
    document.querySelector('.hero-section'),
    
    // First large image in the viewport
    document.querySelector('img[width][height]'),
  ].filter(Boolean);
  
  // Find the largest visible element by rendered size
  let largestElement: HTMLElement | null = null;
  let largestArea = 0;
  
  candidates.forEach((element) => {
    if (!element) return;
    
    const rect = (element as HTMLElement).getBoundingClientRect();
    const area = rect.width * rect.height;
    
    if (area > largestArea) {
      largestElement = element as HTMLElement;
      largestArea = area;
    }
  });
  
  return largestElement;
};

/**
 * Preload critical images to improve LCP
 * @param imagePaths - Array of image URLs to preload
 */
export const preloadCriticalImages = (imagePaths: string[]): void => {
  if (typeof document === 'undefined') return;
  
  // Create link elements for each image
  imagePaths.forEach(path => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = path;
    link.setAttribute('fetchpriority', 'high');
    
    // Append to head
    document.head.appendChild(link);
  });
};

/**
 * Create a progressive, blur-up image loading effect
 * @param fullImageSrc - The full resolution image URL
 * @param placeholderSrc - Low quality image placeholder URL
 * @param altText - Image alt text
 * @param className - Optional CSS class name
 * @returns JSX for the progressive image
 */
export const ProgressiveImage: React.FC<{
  fullImageSrc: string;
  placeholderSrc?: string;
  altText: string;
  className?: string;
  width?: number;
  height?: number;
  dataLcp?: boolean;
}> = ({
  fullImageSrc,
  placeholderSrc,
  altText,
  className = '',
  width,
  height,
  dataLcp = false,
}) => {
  // Implementation would be similar to a React component that:
  // 1. Shows a placeholder image initially
  // 2. Loads the full image in the background
  // 3. Fades in the full image when loaded
  
  // This is a simplified implementation - in practice, you'd need to use
  // React hooks for state management
  
  // Just returning pseudocode since this is in a TypeScript utils file
  return `
    <div className="progressive-image-container ${className}">
      {placeholderSrc && <img 
        src={placeholderSrc} 
        alt={altText} 
        className="placeholder" 
        style={{ position: 'absolute', filter: 'blur(10px)' }}
        width={width}
        height={height}
      />}
      
      <img
        src={fullImageSrc}
        alt={altText}
        className="full-image"
        width={width}
        height={height}
        loading="lazy"
        data-lcp={dataLcp ? "true" : undefined}
        onLoad={() => {
          // Fade in the full image
        }}
      />
    </div>
  `;
};

export default {
  supportsImageFormat,
  generateSrcSet,
  getLCPElement,
  preloadCriticalImages,
  ProgressiveImage
};