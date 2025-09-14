/**
 * Webhook utility for enhanced services forms
 * Handles form submissions to make.com
 */

/**
 * Interface for the webhook payload structure
 */
interface EnhanceServicesPayload {
  formId: string;
  timestamp: string;
  submissionData: {
    name: string;
    email: string;
    phone: string;
    serviceType: string;
    additionalNotes?: string;
  }
}

/**
 * Send enhanced services form data to webhook
 * @param formData Form data to be sent
 * @returns Promise with success status and message
 */
export const submitEnhancedServiceForm = async (
  formData: Record<string, string>
): Promise<{ success: boolean; message: string }> => {
  try {
    // Format data according to required structure
    const payload: EnhanceServicesPayload = {
      formId: "enhance-core-services",
      timestamp: new Date().toISOString(),
      submissionData: {
        name: formData.name || "",
        email: formData.email || "",
        phone: formData.phone || "",
        serviceType: formData.serviceType || "",
        additionalNotes: formData.additionalNotes || ""
      }
    };

    // Log payload for debugging
    console.log('Submitting enhanced service data to webhook:', payload);

    // Send data to make.com webhook
    const response = await fetch('https://hook.us2.make.com/k4savdo31wjvdss4bjx8y6cdwtob984r', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    // Check if submission was successful
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Webhook submission error:', errorText);
      throw new Error(`Error submitting form: ${response.status}`);
    }

    // Return success
    return {
      success: true,
      message: "Your information has been submitted successfully!"
    };
  } catch (error) {
    // Log and handle errors
    console.error('Error submitting to webhook:', error);
    
    // Continue with form submission regardless of webhook failure
    return {
      success: false,
      message: error instanceof Error ? error.message : 'An unexpected error occurred'
    };
  }
}