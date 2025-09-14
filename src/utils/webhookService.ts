/**
 * Webhook Service Utility
 * Handles sending data to external webhooks with proper formatting and error handling
 */

// Webhook URL for Neural Advantage
const NEURAL_ADVANTAGE_WEBHOOK_URL = 'https://hook.us2.make.com/qx7yavsmbv4rwvagkfy4ao3sb35sm3gm';

// Webhook URL for Make.com
const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/siny3mgmxsdl5y10hpt4tkre2d01vkgl';

// Neural Advantage webhook URL
const OLD_NEURAL_ADVANTAGE_WEBHOOK_URL = 'https://hook.us2.make.com/eaaprx14no2lfd8n4sqqvpn4evvvenw5';

// Debounce control for submissions
let lastSubmissionTime = 0;

// Flag to prevent duplicate submissions within a short time window
let isSubmitting = false;

/**
 * Send data to a webhook endpoint
 * @param url - The webhook URL
 * @param data - The data to send (will be JSON stringified)
 * @param options - Additional fetch options
 * @returns Promise with the response
 */
export const sendToWebhook = async (
  url: string, 
  data: Record<string, any>,
  options: RequestInit = {}
): Promise<any> => {
  try {
    // Add timestamp to data if not already present
    const payloadWithMeta = {
      ...data,
      timestamp: data.timestamp || new Date().toISOString(),
      source: data.source || 'website_form'
    };
    
    console.log('Webhook payload:', JSON.stringify(payloadWithMeta));
    console.log('Sending to webhook URL:', url);
    
    // Configure the fetch request with proper headers
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': '*/*', // More permissive Accept header
        ...options.headers
      },
      body: JSON.stringify(payloadWithMeta),
      ...options,
      mode: 'cors' // Ensure CORS is properly handled
    });
    
    // Check if response is ok
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Webhook error (${response.status}): ${errorText}`);
    }
    
    // Check content type to determine how to process the response
    const contentType = response.headers.get('content-type');
    
    // If content type includes "application/json", parse as JSON
    // Otherwise return the text response
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    } else {
      // Return text response or simple success object for non-JSON responses
      const textResponse = await response.text();
      return { success: true, message: textResponse || 'Webhook sent successfully' };
    }
  } catch (error) {
    console.error(`Error sending webhook to ${url}:`, error);
    throw error;
  }
};

/**
 * Retry a webhook sending operation with exponential backoff
 * @param url - The webhook URL
 * @param data - The data to send
 * @param maxRetries - Maximum number of retries
 * @returns Promise with the response or error
 */
export const sendWithRetry = async (
  url: string,
  data: Record<string, any>,
  maxRetries = 3
): Promise<any> => {
  let lastError;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      // Wait longer between each retry attempt (exponential backoff)
      if (attempt > 0) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
      }
      
      return await sendToWebhook(url, data);
    } catch (error) {
      console.warn(`Webhook attempt ${attempt + 1} failed, ${maxRetries - attempt - 1} retries remaining`);
      lastError = error;
    }
  }
  
  throw lastError;
};

/**
 * Log successful webhook submissions to console in development
 * @param url - The webhook URL
 * @param data - The data that was sent
 */
export const logWebhookSuccess = (url: string, data: Record<string, any>) => {
  if (import.meta.env.DEV) {
    console.log(`✅ Webhook successfully sent to ${url}`, { 
      timestamp: new Date().toISOString(),
      url,
      data: { ...data, password: data.password ? '[REDACTED]' : undefined }
    });
  }
};

/**
 * Send newsletter signup data to Make.com webhook
 * @param email - The email address to subscribe
 * @param source - Source of the signup (optional)
 * @returns Promise with the response
 */
export const sendNewsletterSignup = async (
  email: string,
  source: string = 'newsletter_signup'
): Promise<any> => {
  try {
    // Validate email before sending
    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      throw new Error('Invalid email address');
    }

    // Create payload
    const payload = {
      email,
      timestamp: new Date().toISOString(),
      source
    };
    
    // Send to Make.com webhook with retry capability
    const NEWSLETTER_WEBHOOK_URL = 'https://hook.us2.make.com/om58t37pnhdignm5mo44x1lcfstz4ck1';
    const response = await sendWithRetry(NEWSLETTER_WEBHOOK_URL, payload, 2);
    
    // Log success in development environment
    logWebhookSuccess(NEWSLETTER_WEBHOOK_URL, payload);
    
    return {
      success: true,
      message: 'Successfully subscribed to the newsletter',
      data: response
    };
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    throw error;
  }
};

/**
 * Submit form data to the Neural Advantage webhook
 * @param formData - The form data to send
 * @returns Promise with success status and message
 */
export const submitNeuralAdvantageForm = async (
  formData: Record<string, any>
): Promise<{ success: boolean; message: string }> => {
  try {
    // Validate required fields
    if (formData.email && typeof formData.email === 'string' && !formData.email.trim()) {
      console.warn('Neural advantage form validation failed: Email provided but empty');
      // We'll still submit the form with the empty email, as other fields might be valuable
    }
    
    // Prevent rapid submissions (debounce)
    const now = Date.now();
    const timeSinceLastSubmission = now - lastSubmissionTime;
    if (isSubmitting && timeSinceLastSubmission < 2000) {
      return { 
        success: false, 
        message: 'Please wait before submitting again' 
      };
    }
    
    // Set submitting state
    isSubmitting = true;
    lastSubmissionTime = now;
    
    try {
      // Continue with submission
    } finally {
      isSubmitting = false;
    }
    
    // Basic email validation if email is provided
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && typeof formData.email === 'string' && !emailRegex.test(formData.email)) {
      console.warn('Neural advantage form validation failed: Invalid email format');
      return { success: false, message: 'Please enter a valid email address' };
    }
    
    // Format data as required by webhook
    const payload = {
      ...formData,
      timestamp: new Date().toISOString(),
      sourceIdentifier: "Neural Advantage Button",
      form_version: "1.0.2" // Add version for tracking
    };
    
    console.log('Sending data to Neural Advantage webhook:', payload);
    console.log('Webhook URL:', NEURAL_ADVANTAGE_WEBHOOK_URL);
    
    // Send data to webhook
    const response = await fetch(NEURAL_ADVANTAGE_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': '*/*', // Less restrictive Accept header
        'X-Source': 'neural-advantage-app' // Simpler header
      },
      body: JSON.stringify(payload),
      mode: 'cors' // Ensure CORS is enabled
    });

    // Check response status
    // Get response text before checking status to ensure we capture error details
    const responseText = await response.text();
    console.log('Webhook response:', response.status, responseText);
    
    if (!response.ok) {
      console.error('Webhook response not OK:', response.status, responseText);
      const errorText = await response.text();
      console.error('Webhook submission error:', errorText);
      throw new Error(`Error submitting form: ${response.status}`);
    }
    
    // Log success for debugging
    console.log('Neural Advantage webhook submission successful:', payload);
    
    // Return success
    return {
      success: true,
      message: "Your form has been submitted successfully!"
    };
  } catch (error) {
    // Log and handle errors, but don't prevent the original form submission
    console.error('Error submitting to Neural Advantage webhook:', error);
    
    return {
      success: false, 
      message: error instanceof Error ? error.message : 'An unexpected error occurred sending your submission' 
    };
  } finally {
    isSubmitting = false;
  }
}

/**
 * Send Neural Advantage button interaction data to webhook
 * 
 * @param data - The data to send with the webhook
 * @param options - Optional configuration for the request
 * @returns Promise with success status and message
 */
export const sendNeuralAdvantageWebhook = async (
  data: Record<string, any>,
  options: { timeout?: number } = {}
): Promise<{ success: boolean; message: string }> => {
  try {
    // Get a unique session ID from localStorage or generate one
    let sessionId = localStorage.getItem('neural_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem('neural_session_id', sessionId);
    }
    
    // Get user ID if available
    const userId = localStorage.getItem('user_id') || undefined;
    
    // Prepare the payload with required data
    const payload = {
      ...data,
      timestamp: new Date().toISOString(),
      session_id: sessionId,
      user_id: userId,
      page_location: window.location.href,
      page_path: window.location.pathname,
      referrer: document.referrer || undefined,
      screen_size: `${window.innerWidth}x${window.innerHeight}`,
      user_agent: navigator.userAgent,
      source: "Neural Advantage Button",
      // Make sure these required fields are present
      firstName: data.firstName || localStorage.getItem('user_firstName') || 'Guest',
      lastName: data.lastName || localStorage.getItem('user_lastName') || 'User',
      serviceType: data.serviceType || 'Neural Advantage',
      interaction_type: data.interaction_type || 'click'
    };
    
    console.log('Sending data to Neural Advantage webhook:', payload);
    console.log('Webhook URL:', NEURAL_ADVANTAGE_WEBHOOK_URL);
    
    // Create an AbortController for timeout
    const controller = new AbortController();
    const timeout = options.timeout || 5000; // Default 5 second timeout
    
    // Set up timeout
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
      // Send data to webhook with timeout
      const response = await fetch(NEURAL_ADVANTAGE_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Required
          'Accept': '*/*', // Less restrictive Accept header
          'X-Source': 'neural-advantage-app', // Simpler header
          'X-Session-ID': sessionId
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
        mode: 'cors' // Ensure CORS is properly handled
      });
      
      // Clear timeout
      clearTimeout(timeoutId);
      
      // Check for successful response
      if (response.status === 200) {
        console.log('Neural Advantage webhook successfully sent data');

        // Try to parse response text
        const responseText = await response.text();
        console.log('Response text:', responseText);
       
        // Log success with payload for debugging
        logWebhookSuccess(NEURAL_ADVANTAGE_WEBHOOK_URL, payload);
        
        return {
          success: true,
          message: "Data successfully sent to webhook"
        };
      } else {
        const errorText = await response.text();
        console.error(`Neural Advantage webhook error (HTTP ${response.status}):`, errorText);
        
        return {
          success: false,
          message: `Webhook error: ${response.status} - ${errorText}`
        };
      }
    } catch (error) {
      // Clear timeout if fetch throws
      clearTimeout(timeoutId);
      
      // Check if error is due to timeout
      if (error instanceof DOMException && error.name === 'AbortError') {
        console.error('Neural Advantage webhook request timed out');
        return {
          success: false,
          message: 'Webhook request timed out after ' + timeout + 'ms'
        };
      }
      
      throw error;
    }
  } catch (error) {
    // Log failed attempt for debugging
    console.error('Neural Advantage webhook error:', error);
    
    // Record failed attempt in localStorage for potential retry later
    try {
      const failedAttempts = JSON.parse(localStorage.getItem('webhook_failures') || '[]');
      failedAttempts.push({
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error',
        data
      });
      localStorage.setItem('webhook_failures', JSON.stringify(failedAttempts.slice(-10)));
    } catch (storageError) {
      console.error('Error logging webhook failure:', storageError);
    }
    
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An unexpected error occurred'
    };
  }
}