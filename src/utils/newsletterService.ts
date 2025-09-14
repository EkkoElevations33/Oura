/**
 * Newsletter Service
 * Handles newsletter signup functionality including database operations and webhook triggers
 */
import { sendToWebhook } from './webhookService';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client if environment variables are available
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let supabase: any = null;

// Only initialize Supabase if credentials are available
if (supabaseUrl && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.warn('Failed to initialize Supabase client:', error);
  }
}

// Interface for email subscription data
interface NewsletterSubscription {
  email: string;
  first_name?: string;
  last_name?: string;
  source?: string;
  consent?: boolean;
  welcome_gift?: 'discount' | 'rewards';
  phone?: string;
  additional_info?: Record<string, any>;
}

/**
 * Add email to database if available and trigger webhook
 * @param subscriptionData - The subscription data including email and optional fields
 * @returns Promise with success status and message
 */
export const subscribeToNewsletter = async (
  subscriptionData: NewsletterSubscription
): Promise<{ success: boolean; message: string }> => {
  try {
    const { email, source = 'newsletter_signup', ...otherData } = subscriptionData;

    // Validate email format
    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return {
        success: false,
        message: 'Please enter a valid email address'
      };
    }

    let dbSuccess = false;
    
    // Add to database (if Supabase is initialized)
    if (supabase) {
      try {
        // First, check if table exists by attempting to query it
        const { error: tableCheckError } = await supabase
          .from('newsletter_subscribers')
          .select('count', { count: 'exact', head: true });
          
        // If the table doesn't exist, we'll skip database operations
        if (tableCheckError) {
          console.warn('Newsletter subscribers table not available:', tableCheckError.message);
        } else {
          // Table exists, proceed with normal operation
          // Check if email already exists
          const { data: existingSubscribers, error: queryError } = await supabase
            .from('newsletter_subscribers')
            .select('id')
            .eq('email', email)
            .limit(1);

          if (queryError) {
            console.warn('Error checking for existing subscriber:', queryError);
          } else if (existingSubscribers && existingSubscribers.length > 0) {
            // If email exists, update the record
            const { error: updateError } = await supabase
              .from('newsletter_subscribers')
              .update({
                updated_at: new Date().toISOString(),
                ...otherData
              })
              .eq('email', email);

            if (updateError) {
              console.warn('Error updating existing subscriber:', updateError);
            } else {
              dbSuccess = true;
            }
          } else {
            // If email doesn't exist, insert new record
            const { error: insertError } = await supabase
              .from('newsletter_subscribers')
              .insert([
                {
                  email,
                  created_at: new Date().toISOString(),
                  ...otherData
                }
              ]);

            if (insertError) {
              console.warn('Error inserting new subscriber:', insertError);
            } else {
              dbSuccess = true;
            }
          }
        }
      } catch (dbError) {
        console.error('Database error during newsletter signup:', dbError);
        // Continue with webhook even if database operation fails
      }
    }

    // Send complete subscription data to the webhook
    const WEBHOOK_URL = 'https://hook.us2.make.com/om58t37pnhdignm5mo44x1lcfstz4ck1';
    
    // Prepare a complete payload with all form data
    const webhookPayload = {
      ...subscriptionData,
      timestamp: new Date().toISOString(),
      form_type: 'newsletter',
      db_operation_success: dbSuccess
    };
    
    // Send to webhook
    await sendToWebhook(WEBHOOK_URL, webhookPayload);

    return {
      success: true,
      message: dbSuccess
        ? 'Thank you for subscribing! Your information was successfully saved.'
        : 'Thank you for subscribing to our newsletter!'
    };
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return {
      success: false,
      message: error instanceof Error 
        ? error.message 
        : 'An error occurred while processing your subscription. Please try again.'
    };
  }
};