/**
 * Test Data and Documentation for Make.com Webhook Configuration
 * Use these examples to set up and test your Make.com scenario
 */

// Sample test payloads for Make.com webhook testing
export const SAMPLE_PAYLOADS = {
  // Valid submission example
  validSubmission: {
    email: "john.doe@example.com",
    phone_number: "+1234567890",
    service_type: "Neural Assessment",
    source: "neural_advantage_button",
    timestamp: "2024-01-15T10:30:00.000Z"
  },
  
  // International phone number example
  internationalPhone: {
    email: "maria.garcia@example.com",
    phone_number: "+34612345678",
    service_type: "Cognitive Enhancement", 
    source: "neural_advantage_button",
    timestamp: "2024-01-15T10:35:00.000Z"
  },
  
  // Different service type example
  performanceOptimization: {
    email: "alex.chen@example.com",
    phone_number: "(555) 123-4567",
    service_type: "Performance Optimization",
    source: "neural_advantage_button", 
    timestamp: "2024-01-15T10:40:00.000Z"
  }
};

// Error test cases for validation testing
export const ERROR_TEST_CASES = {
  // Missing email
  missingEmail: {
    phone_number: "+1234567890",
    service_type: "Neural Assessment",
    source: "neural_advantage_button",
    timestamp: "2024-01-15T10:30:00.000Z"
  },
  
  // Invalid email format
  invalidEmail: {
    email: "invalid-email-format",
    phone_number: "+1234567890", 
    service_type: "Neural Assessment",
    source: "neural_advantage_button",
    timestamp: "2024-01-15T10:30:00.000Z"
  },
  
  // Invalid phone number
  invalidPhone: {
    email: "test@example.com",
    phone_number: "123", // Too short
    service_type: "Neural Assessment",
    source: "neural_advantage_button",
    timestamp: "2024-01-15T10:30:00.000Z"
  },
  
  // Invalid service type
  invalidServiceType: {
    email: "test@example.com",
    phone_number: "+1234567890",
    service_type: "Invalid Service", // Not in allowed list
    source: "neural_advantage_button",
    timestamp: "2024-01-15T10:30:00.000Z"
  }
};

/**
 * Make.com Scenario Configuration Guide
 * 
 * STEP 1: Create New Scenario
 * - Go to Make.com dashboard
 * - Click "Create a new scenario"
 * - Search for "Webhooks" in the app list
 * - Select "Custom webhook" as your trigger
 * 
 * STEP 2: Configure Webhook Trigger
 * - Click on the webhook module
 * - Click "Add" to create a new webhook
 * - Name it "Neural Advantage Lead Capture"
 * - Copy the generated webhook URL
 * - Set HTTP method to "POST"
 * - Content type: "application/json"
 * 
 * STEP 3: Data Structure Setup
 * The webhook will receive this JSON structure:
 * {
 *   "email": "string (required)",
 *   "phone_number": "string (required)", 
 *   "service_type": "string (required, enum)",
 *   "source": "string",
 *   "timestamp": "string (ISO date)"
 * }
 * 
 * STEP 4: Add Data Validation (Optional)
 * - Add a "Filter" module after the webhook
 * - Set conditions to validate required fields:
 *   - email exists AND matches email pattern
 *   - phone_number exists AND length >= 10
 *   - service_type in ["Neural Assessment", "Cognitive Enhancement", "Performance Optimization", "Brain Training"]
 * 
 * STEP 5: Add CRM/Database Module
 * - Add your CRM module (HubSpot, Salesforce, Airtable, etc.)
 * - Map the webhook data to CRM fields:
 *   - Email → Email field
 *   - phone_number → Phone field  
 *   - service_type → Lead source or custom field
 *   - timestamp → Date created
 * 
 * STEP 6: Add Email Notification
 * - Add "Email" module for automated response
 * - Configure template with user's email
 * - Subject: "Thank you for your Neural Advantage inquiry"
 * - Include next steps and contact information
 * 
 * STEP 7: Add Internal Notification
 * - Add another "Email" module for sales team
 * - Send to sales@yourcompany.com
 * - Include all captured lead data
 * - Mark as "Neural Advantage Interest" for follow-up
 * 
 * STEP 8: Error Handling
 * - Add error handler route for failed validations
 * - Return appropriate HTTP status codes:
 *   - 200: Success
 *   - 400: Bad request (validation failed)
 *   - 500: Internal error
 * 
 * STEP 9: Testing
 * - Use the test payloads in SAMPLE_PAYLOADS
 * - Verify each step executes correctly
 * - Test error scenarios with ERROR_TEST_CASES
 * - Check data appears correctly in your CRM
 * 
 * STEP 10: Integration
 * - Copy your webhook URL from Make.com
 * - Replace 'YOUR_WEBHOOK_URL_HERE' in the frontend code
 * - Test end-to-end from the website form
 */

// Expected HTTP Response Codes from Make.com
export const EXPECTED_RESPONSES = {
  success: {
    status: 200,
    body: "Accepted" // Make.com typically returns this for successful webhooks
  },
  
  validationError: {
    status: 400,
    body: {
      error: "Validation failed",
      details: "Missing required fields or invalid format"
    }
  },
  
  serverError: {
    status: 500,
    body: {
      error: "Internal server error",
      details: "Error processing webhook in Make.com scenario"
    }
  }
};