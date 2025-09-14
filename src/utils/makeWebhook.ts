/**
 * Utility service for sending data to Make.com webhook
 */

// Webhook URL for Make.com
const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/siny3mgmxsdl5y10hpt4tkre2d01vkgl';

// Interface for the data to be sent to Make.com
export interface MakeWebhookPayload {
  service_type: string;
  price: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  selected_plan: string;
  submission_date: string;
  additional_requirements?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  payment_method?: string;
  transaction_id?: string;
}

// Flag to prevent duplicate submissions within a short time window
let isSubmitting = false;
let lastSubmissionTimestamp = 0;
const SUBMISSION_COOLDOWN = 2000; // 2 seconds

/**
 * Sanitize input data to prevent XSS attacks
 * @param data Raw input data
 */
export const sanitizeData = (data: Record<string, any>): Record<string, any> => {
  const sanitized: Record<string, any> = {};
  
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      // Basic sanitization - remove HTML tags and trim
      sanitized[key] = value.replace(/<\/?[^>]+(>|$)/g, "").trim();
    } else {
      sanitized[key] = value;
    }
  }
  
  return sanitized;
};

/**
 * Validate required fields in the data
 * @param data Data to validate
 * @param requiredFields Array of field names that are required
 */
export const validateFields = (
  data: Record<string, any>, 
  requiredFields: string[]
): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  for (const field of requiredFields) {
    if (!data[field] || (typeof data[field] === 'string' && data[field].trim() === '')) {
      errors[field] = `${field.replace(/_/g, ' ')} is required`;
    }
  }
  
  // Validate email format if email is present
  if (data.customer_email && typeof data.customer_email === 'string') {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(data.customer_email)) {
      errors.customer_email = 'Please enter a valid email address';
    }
  }
  
  // Validate phone format if phone is present
  if (data.customer_phone && typeof data.customer_phone === 'string') {
    const phoneRegex = /^\+?[\d\s\-()]{7,}$/; // Basic phone validation
    if (!phoneRegex.test(data.customer_phone)) {
      errors.customer_phone = 'Please enter a valid phone number';
    }
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Send data to Make.com webhook
 * @param data The data to send to Make.com
 */
export const sendToMakeWebhook = async (data: MakeWebhookPayload): Promise<{success: boolean; message: string}> => {
  // Check for duplicate submission
  const currentTime = Date.now();
  if (isSubmitting || (currentTime - lastSubmissionTimestamp < SUBMISSION_COOLDOWN)) {
    return { 
      success: false, 
      message: 'A submission is already in progress. Please wait a moment.'
    };
  }
  
  try {
    isSubmitting = true;
    
    // Sanitize the data
    const sanitizedData = sanitizeData(data);
    
    // Validate required fields
    const requiredFields = [
      'service_type',
      'price',
      'customer_name',
      'customer_email',
      'customer_phone',
      'selected_plan'
    ];
    
    const validation = validateFields(sanitizedData, requiredFields);
    
    if (!validation.valid) {
      return {
        success: false,
        message: 'Please fill in all required fields correctly'
      };
    }
    
    // Add submission timestamp
    if (!sanitizedData.submission_date) {
      sanitizedData.submission_date = new Date().toISOString();
    }
    
    // Send the data to Make.com
    const response = await fetch(MAKE_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sanitizedData),
    });
    
    // Update last submission timestamp
    lastSubmissionTimestamp = Date.now();
    
    // Check response
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Webhook error:', errorText);
      throw new Error(`Webhook error: ${response.status}`);
    }
    
    return {
      success: true,
      message: 'Your order has been submitted successfully!'
    };
  } catch (error) {
    console.error('Error sending data to webhook:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An error occurred when processing your order'
    };
  } finally {
    isSubmitting = false;
  }
};