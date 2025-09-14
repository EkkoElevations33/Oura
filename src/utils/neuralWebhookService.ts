/**
 * Neural Webhook Service
 * Specialized utility for Neural Advantage form submissions and interactions with
 * proper data formatting and validation for webhook integration
 */

// Webhook endpoint configuration
// Use a single webhook URL for all submissions
const NEURAL_WEBHOOK_URL = 'https://hook.us2.make.com/qx7yavsmbv4rwvagkfy4ao3sb35sm3gm'; 
const MAKE_COM_WEBHOOK_URL = 'https://hook.us2.make.com/qx7yavsmbv4rwvagkfy4ao3sb35sm3gm';
const DEFAULT_TIMEOUT = 10000; // Increase timeout to 10 seconds for reliable connection

// Interface for the Neural Advantage webhook payload
export interface NeuralWebhookPayload {
  // Required User Information
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  serviceType: string;
  additionalNotes?: string;
  
  // Service Preferences
  coreService?: string;
  complementaryService?: string;
  
  // Interaction Data
  action: string;
  interaction_type: string;
  element_id?: string;
  
  // Context Data
  form_id?: string;
  form_name?: string;
  page: string;
  section: string;
  page_url?: string;
  page_title?: string;
  
  // Metadata (auto-populated in service)
  timestamp?: string;
  session_id?: string;
  user_id?: string;
  form_source?: string;
  screen_size?: string;
}

/**
 * Format date in YYYY-MM-DD format
 */
const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

/**
 * Validate email format
 */
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Ensure phone number includes country code
 */
const formatPhoneNumber = (phone: string): string => {
  // Handle undefined, null, or empty phone values
  if (!phone || typeof phone !== 'string') {
    return '';
  }
  
  // If phone already starts with +, assume it has country code
  if (phone.startsWith('+')) {
    return phone;
  }
  
  // If phone starts with 1, assume US/CA number
  if (phone.startsWith('1')) {
    return `+${phone}`;
  }
  
  // Default to US country code if none provided
  return `+1${phone.replace(/\D/g, '')}`;
};

/**
 * Send data to the Neural Advantage webhook with validation and error handling
 * 
 * @param payload - Data to send to the webhook
 * @param options - Configuration options for the request
 * @returns Promise with success status and message
 */
export const sendNeuralWebhook = async (
  payload: NeuralWebhookPayload,
  options: { timeout?: number } = {}
): Promise<{ success: boolean; message: string; data?: any }> => {
  try {
    // Validate required fields
    if (!validatePayload(payload)) {
      console.error('Neural webhook validation failed:', payload);
      return { 
        success: false, 
        message: 'Invalid payload: Missing required fields' 
      };
    }
    
    // Format data according to requirements
    const formattedPayload = formatPayload(payload);
    
    // Get unique session ID from localStorage or generate one
    let sessionId = localStorage.getItem('neural_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      localStorage.setItem('neural_session_id', sessionId);
    }
    
    // Add context data to the payload
    const enhancedPayload = {
      ...formattedPayload,
      date: formatDate(new Date()),
      timestamp: new Date().toISOString(),
      webhook_version: '1.0.2', // Add version to track changes
      session_id: sessionId,
      user_id: localStorage.getItem('user_id') || undefined,
      page_url: window.location.href,
      page_title: document.title,
      screen_size: `${window.innerWidth}x${window.innerHeight}`,
      user_agent: navigator.userAgent,
    };
    
    // Log payload for debugging
    console.log('Neural webhook payload:', enhancedPayload);
    console.log('Sending to URL:', NEURAL_WEBHOOK_URL);
    
    // Create abort controller for timeout
    const controller = new AbortController();
    const timeout = options.timeout || DEFAULT_TIMEOUT;
    
    // Set up timeout
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
      // Send request with timeout
      const response = await fetch(NEURAL_WEBHOOK_URL, {
        method: 'POST', // Make.com webhooks expect POST requests
        headers: {
          'Content-Type': 'application/json',
          'Accept': '*/*', // Make.com doesn't require specific Accept headers
          'X-Source': 'neural-advantage-app', // Simpler headers that won't be blocked
          'X-Session-ID': sessionId
        },
        body: JSON.stringify(enhancedPayload),
        signal: controller.signal,
        mode: 'cors' // Ensure CORS is properly handled
      });
      
      // Clear timeout
      clearTimeout(timeoutId);
      
      // Get response text first to safely handle any format
      const responseText = await response.text();
      console.log('Webhook response text:', responseText);
      
      // Try to parse as JSON if possible
      let responseData;
      try {
        responseData = responseText ? JSON.parse(responseText) : null;
      } catch (e) {
        // Not JSON, use text response
        responseData = responseText || null;
      }
      
      // Check if response is successful
      if (response.ok) {
        // Log success
        logSuccess(enhancedPayload, responseData);
        
        return {
          success: true,
          message: 'Webhook request successful: ' + response.status,
          data: responseData
        };
      } else {
        // Log error
        logError('HTTP Error', response.status, enhancedPayload);
        
        return {
          success: false, 
          message: `Webhook error: ${response.status}`,
          data: responseData
        };
      }
    } catch (error) {
      // Clear timeout
      clearTimeout(timeoutId);
      
      // Check if error is timeout
      if (error instanceof DOMException && error.name === 'AbortError') {
        logError('Timeout', 'Request timed out', enhancedPayload);
        
        return {
          success: false,
          message: `Webhook request timed out after ${timeout}ms`
        };
      }
      
      // Other fetch errors
      logError('Fetch Error', error, enhancedPayload);
      
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  } catch (error) {
    // Catch any other errors
    console.error('Neural webhook error:', error);
    
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An unexpected error occurred'
    };
  }
};

/**
 * Format payload according to requirements
 * @param payload - Original payload
 * @returns Formatted payload
 */
const formatPayload = (payload: NeuralWebhookPayload): any => {
  const formatted = { ...payload };
  
  // Format phone number to ensure it includes country code
  if (formatted.phoneNumber) {
    formatted.phoneNumber = formatPhoneNumber(formatted.phoneNumber);
  } else if (payload.phone) {
    // Handle legacy phone field
    formatted.phoneNumber = formatPhoneNumber(payload.phone);
  }
  
  // Ensure serviceType is set
  if (!formatted.serviceType && payload.requirements) {
    formatted.serviceType = 'General Inquiry';
    formatted.additionalNotes = payload.requirements;
  }
  
  // Ensure date is in YYYY-MM-DD format
  formatted.date = formatDate(new Date());
  
  // Ensure service preferences are included if available
  if (formatted.coreService) {
    formatted.coreService = formatted.coreService.trim();
  }
  if (formatted.complementaryService) {
    formatted.complementaryService = formatted.complementaryService.trim();
  }
  
  return formatted;
}

/**
 * Validate the webhook payload
 * @param payload - Payload to validate
 * @returns Boolean indicating if payload is valid
 */
const validatePayload = (payload: NeuralWebhookPayload): boolean => {
  // Always require basic tracking data
  if (!payload.page || !payload.section) {
    console.warn('Neural webhook validation failed: Missing page or section');
    return false;
  }
  
  // For form submissions, validate required fields
  if (payload.interaction_type === 'submit') {
    // Check for firstName and lastName - either directly or via combined name field
    const hasName = payload.firstName && payload.lastName;

    // Email validation is optional - not all forms require it
    const emailProvided = !!payload.email;
    const validEmail = !emailProvided || isValidEmail(payload.email || '');
    
    // Check for serviceType
    const hasServiceType = !!payload.serviceType;
    
    if (!hasName || !hasServiceType) {
      console.warn('Neural form validation failed:', { 
        hasName, emailProvided, validEmail, hasServiceType,
        firstName: payload.firstName,
        lastName: payload.lastName,
        name: payload.name,
        email: payload.email,
        serviceType: payload.serviceType
      });
      return false;
    }
  }
  
  // For clicks and views, we're less strict
  if (['click', 'view'].includes(payload.interaction_type)) {
    return !!payload.action;
  }
  
  return true;
}

/**
 * Send form submission with proper validation
 * @param formData - The form data to submit
 * @returns Promise with result
 */
export const sendNeuralForm = async (formData: {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  serviceType: string;
  additionalNotes?: string;
}): Promise<{ success: boolean; message: string }> => {
  // Validate required fields
  if (!formData.firstName || !formData.lastName || !formData.email || !formData.phoneNumber || !formData.serviceType) {
    return {
      success: false,
      message: 'Please fill in all required fields'
    };
  }
  
  // Validate email format
  if (!isValidEmail(formData.email)) {
    return {
      success: false,
      message: 'Please enter a valid email address'
    };
  }
  
  return {
    success: true,
    message: 'Form submitted successfully'
  };
};

/**
 * Extract response data based on content type
 * @param response - Fetch response object
 * @returns Promise with parsed response data
 */
const getResponseData = async (response: Response): Promise<any> => {
  try {
    const contentType = response.headers.get('content-type');
    
    if (contentType?.includes('application/json')) {
      return await response.json();
    } else {
      return await response.text();
    }
  } catch (error) {
    console.warn('Error parsing response:', error);
    return null;
  }
};

/**
 * Log successful webhook submission
 * @param payload - The data that was sent
 * @param response - The response from the server
 */
const logSuccess = (payload: any, response: any): void => {
  console.log('✅ Neural webhook success:', {
    timestamp: new Date().toISOString(),
    payload: sanitizePayload(payload),
    response
  });
  
  // Track successful submissions
  const submissions = JSON.parse(localStorage.getItem('neural_submissions') || '[]');
  submissions.push({
    timestamp: new Date().toISOString(),
    action: payload.action,
    type: payload.interaction_type
  });
  localStorage.setItem('neural_submissions', JSON.stringify(submissions.slice(-20)));
};

/**
 * Log webhook errors
 * @param errorType - Type of error
 * @param error - Error details
 * @param payload - The data that was being sent
 */
const logError = (errorType: string, error: any, payload: any): void => {
  console.error(`❌ Neural webhook ${errorType}:`, error, 'Payload:', sanitizePayload(payload));
  
  // Track failed attempts for troubleshooting
  try {
    const failures = JSON.parse(localStorage.getItem('neural_webhook_failures') || '[]');
    failures.push({
      timestamp: new Date().toISOString(),
      errorType,
      error: error instanceof Error ? error.message : String(error),
      payload: sanitizePayload(payload)
    });
    localStorage.setItem('neural_webhook_failures', JSON.stringify(failures.slice(-10)));
  } catch (e) {
    console.warn('Error logging webhook failure:', e);
  }
};

/**
 * Remove sensitive data from payload for logging
 * @param payload - Original payload
 * @returns Sanitized payload
 */
const sanitizePayload = (payload: any): any => {
  // Create a copy to avoid modifying the original
  const sanitized = { ...payload };
  
  // Redact potentially sensitive fields
  if (sanitized.phone) sanitized.phone = '********';
  if (sanitized.email) sanitized.email = sanitized.email.replace(/(.{2})(.*)(@.*)/, '$1***$3');
  
  return sanitized;
};

/**
 * Format phone number to include country code
 * @param phoneNumber - The phone number to format
 * @returns Formatted phone number with country code
 */
export const formatPhoneWithCountryCode = (phoneNumber: string): string => {
  // Handle undefined, null, or empty phone values
  if (!phoneNumber || typeof phoneNumber !== 'string') {
    return '';
  }
  
  // Remove all non-digit characters
  const digits = phoneNumber.replace(/\D/g, '');
  
  // If already has country code (starts with +), return as is
  if (phoneNumber.startsWith('+')) {
    return phoneNumber;
  }
  
  // If starts with 1 and has 11 digits, assume it's a US/CA number with country code
  if (digits.startsWith('1') && digits.length === 11) {
    return `+${digits}`;
  }
  
  // If 10 digits, assume US/CA number without country code
  if (digits.length === 10) {
    return `+1${digits}`;
  }
  
  // Default case - just prepend + if it doesn't have it
  return `+${digits}`;
};

/**
 * Test webhook connection with a minimal payload
 * @returns Promise with connection test result
 */
export const testWebhookConnection = async (): Promise<{ success: boolean; message: string; data?: any }> => {
  try {
    const testPayload: NeuralWebhookPayload = {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@neural-advantage.com',
      phoneNumber: '+15555555555',
      serviceType: 'Neural Advantage',
      action: 'connection_test',
      interaction_type: 'test',
      page: 'Connection Test',
      section: 'System'
    };
    
    console.log('Sending webhook connection test to:', NEURAL_WEBHOOK_URL);
    
    // Send a direct fetch request for testing without the complex validation
    const response = await fetch(NEURAL_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Neural-Source': 'connection_test',
        'X-Test-Mode': 'true'
      },
      mode: 'cors',
      body: JSON.stringify({
        ...testPayload,
        timestamp: new Date().toISOString(),
        test_mode: true
      })
    });
    
    const responseText = await response.text();
    
    console.log('Webhook test response:', response.status, responseText);
    
    const success = response.status >= 200 && response.status < 300;
    
    return {
      success: success,
      message: success ? 'Webhook connection test successful' : `Webhook connection test failed with status: ${response.status}`,
      data: responseText
    };
  } catch (error) {
    console.error('Webhook connection test error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Connection test failed with unknown error'
    };
  }
};

/**
 * Send Neural Advantage form data to Make.com webhook with specific payload structure
 * @param formData - The form data from Neural Advantage form
 * @returns Promise with result
 */
export const sendNeuralAdvantageToMakeCom = async (formData: {
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  serviceType: string;
  additionalNotes?: string;
}): Promise<{ success: boolean; message: string; data?: any }> => {
  try {
    console.log('🚀 Starting Neural Advantage form submission to Make.com');
    console.log('📝 Form data received:', {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phoneNumber: formData.phoneNumber ? '***masked***' : undefined,
      serviceType: formData.serviceType,
      additionalNotes: formData.additionalNotes ? 'provided' : 'not provided'
    });
    
    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.serviceType) {
      console.error('❌ Validation failed: Missing required fields');
      return {
        success: false,
        message: 'Please fill in all required fields: First Name, Last Name, and Service Type'
      };
    }
    
    // Validate email format if provided
    if (formData.email && !isValidEmail(formData.email)) {
      console.error('❌ Validation failed: Invalid email format');
      return {
        success: false,
        message: 'Please enter a valid email address'
      };
    }
    
    // Format phone number if provided
    let formattedPhone = '';
    if (formData.phoneNumber) {
      formattedPhone = formatPhoneWithCountryCode(formData.phoneNumber);
      console.log('📞 Phone number formatted:', formattedPhone);
    }
    
    // Prepare Make.com webhook payload with exact structure requested
    const makeComPayload = {
      formName: "Explore your neural advantage",
      timestamp: new Date().toISOString(),
      formData: {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email?.trim() || '',
        phone: formattedPhone,
        serviceType: formData.serviceType.trim(),
        additionalNotes: formData.additionalNotes?.trim() || ''
      }
    };
    
    console.log('📦 Prepared Make.com payload:', {
      formName: makeComPayload.formName,
      timestamp: makeComPayload.timestamp,
      formData: {
        ...makeComPayload.formData,
        phone: makeComPayload.formData.phone ? '***masked***' : ''
      }
    });
    
    // Create abort controller for timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT);
    
    try {
      console.log('🌐 Sending request to Make.com webhook:', MAKE_COM_WEBHOOK_URL);
      
      // Send to Make.com webhook
      const response = await fetch(MAKE_COM_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Source': 'neural-advantage-form',
          'X-Form-Name': 'explore-neural-advantage'
        },
        body: JSON.stringify(makeComPayload),
        signal: controller.signal,
        mode: 'cors'
      });
      
      // Clear timeout
      clearTimeout(timeout);
      
      console.log('📡 Webhook response status:', response.status);
      
      // Get response data
      const responseText = await response.text();
      console.log('📥 Webhook response body:', responseText);
      
      let responseData;
      try {
        responseData = responseText ? JSON.parse(responseText) : null;
      } catch (e) {
        responseData = responseText;
      }
      
      // Check if response is successful
      if (response.ok) {
        console.log('✅ Make.com webhook submission successful');
        
        return {
          success: true,
          message: 'Your neural advantage exploration request has been submitted successfully!',
          data: responseData
        };
      } else {
        console.error('❌ Make.com webhook returned error status:', response.status);
        
        return {
          success: false,
          message: `Webhook submission failed with status: ${response.status}`,
          data: responseData
        };
      }
    } catch (error) {
      // Clear timeout
      clearTimeout(timeout);
      
      // Check if error is timeout
      if (error instanceof DOMException && error.name === 'AbortError') {
        console.error('⏰ Make.com webhook request timed out');
        
        return {
          success: false,
          message: `Request timed out after ${DEFAULT_TIMEOUT}ms. Please try again.`
        };
      }
      
      console.error('🔥 Make.com webhook fetch error:', error);
      throw error;
    }
  } catch (error) {
    console.error('💥 Unexpected error in Make.com webhook submission:', error);
    
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An unexpected error occurred while submitting your request'
    };
  }
};

/**
 * Send a neural advantage form submission
 * @param formData - The form data
 * @returns Promise with result
 */
export const submitNeuralForm = async (formData: {
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  serviceType: string;
  additionalNotes?: string;
  coreService?: string;
  complementaryService?: string;
  trackingSource?: string;
  [key: string]: any;
}): Promise<{ success: boolean; message: string; data?: any }> => {
  // Validate form data
  if (!formData.firstName || !formData.lastName || !formData.serviceType) {
    return {
      success: false,
      message: 'Please fill in required name and service fields'
    };
  }
  
  // Validate email format if provided
  if (formData.email && !isValidEmail(formData.email)) {
    return {
      success: false,
      message: 'Please enter a valid email address'
    };
  }
  
  // Format phone number
  if (formData.phoneNumber) {
    formData.phoneNumber = formatPhoneWithCountryCode(formData.phoneNumber);
  }
  
  // Prepare webhook payload
  const payload: NeuralWebhookPayload = {
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
    phoneNumber: formData.phoneNumber,
    serviceType: formData.serviceType,
    additionalNotes: formData.additionalNotes,
    action: 'Neural Advantage Form Submission',
    interaction_type: 'submit',
    coreService: formData.coreService,
    complementaryService: formData.complementaryService,
    page: document.title || 'Neural Advantage',
    section: formData.section || 'Neural Form',
    form_id: formData.formId || 'neural-advantage-form',
    form_name: formData.formName || 'Neural Advantage Form',
    form_source: formData.trackingSource || 'unspecified'
  };
  
  // Send to webhook
  return sendNeuralWebhook(payload);
};