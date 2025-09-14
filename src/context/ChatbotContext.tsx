import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

interface ChatbotContextType {
  messages: ChatMessage[];
  sendMessage: (message: string) => void;
  isTyping: boolean;
  greeting: string;
  clearMessages: () => void;
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

export const ChatbotProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [greeting, setGreeting] = useState("Hi there! How can I help you today?");
  
  // Responses for the AI chatbot
  const responses: Record<string, string> = {
    pricing: "EkkoElevations33 offers several pricing packages tailored to different business needs. Our most popular options include:\n\n- Professional Website Package: $499.99\n- Website + AI Chatbot Bundle: $749.99/mo\n- Full Service AI Reception: $299.99/mo\n\nAll packages include a 14-day free trial and include 24/7 support.",
    
    capabilities: "Our AI-powered platform offers a wide range of capabilities including:\n\n- 24/7 Virtual Reception Services\n- Intelligent Chatbot with Natural Language Understanding\n- Professional Website Creation with AI Optimization\n- Appointment Scheduling and Management\n- Real-time Data Analysis and Business Insights\n- Custom Integrations with Your Existing Software",
    
    support: "We provide comprehensive support through multiple channels:\n\n- 24/7 AI-powered chat support\n- Dedicated human support team available Mon-Fri, 8am-8pm EST\n- Extensive documentation and video tutorials\n- Regular check-ins during implementation\n- Quarterly strategy consultations for enterprise clients",
    
    implementation: "Our implementation process is quick and hassle-free:\n\n1. Schedule a brief consultation call\n2. Our team configures your custom solution\n3. Integration with your existing systems (4 hours or less)\n4. Training and onboarding for your team\n5. Go live with continuous optimization",
    
    benefits: "Businesses implementing our solutions experience significant benefits:\n\n- 385% average ROI within 6 months\n- 78% reduction in missed calls and opportunities\n- 92% increase in qualified lead capture\n- 4.8 hour average time savings per day\n- 24/7 professional presence without staffing costs",
    
    trial: "Yes! We offer a 14-day free trial on all our services. During this period, you'll have full access to all features with no commitment required. Our team provides comprehensive onboarding to ensure you get the maximum value from your trial period. Would you like me to set up your trial account?",
    
    getstarted: "Getting started with EkkoElevations33 is simple:\n\n1. Click the 'Begin Your Ascension' button on our homepage\n2. Fill out the brief onboarding form\n3. Schedule your strategic consultation call\n4. Receive your custom implementation within 4 hours\n5. Start enjoying the benefits immediately\n\nWould you like me to help you begin this process now?",
  };
  
  // Function to simulate a typing delay
  const simulateTyping = (text: string) => {
    // Calculate typing delay based on message length (minimum 1.5s, maximum 3.5s)
    const typingDelay = Math.min(Math.max(text.length * 30, 1500), 3500);
    
    setIsTyping(true);
    
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsTyping(false);
        resolve();
      }, typingDelay);
    });
  };
  
  // Function to generate AI response
  const generateResponse = async (userMessage: string) => {
    // Convert message to lowercase for easier matching
    const message = userMessage.toLowerCase();
    
    // Determine the most appropriate response
    let response = '';
    
    if (message.includes('pricing') || message.includes('cost') || message.includes('price')) {
      response = responses.pricing;
    } else if (message.includes('what can you') || message.includes('capabilities') || message.includes('features')) {
      response = responses.capabilities;
    } else if (message.includes('support') || message.includes('help')) {
      response = responses.support;
    } else if (message.includes('implement') || message.includes('setup') || message.includes('install')) {
      response = responses.implementation;
    } else if (message.includes('benefit') || message.includes('advantage') || message.includes('roi')) {
      response = responses.benefits;
    } else if (message.includes('trial') || message.includes('free')) {
      response = responses.trial;
    } else if (message.includes('get started') || message.includes('begin') || message.includes('how to start')) {
      response = responses.getstarted;
    } else {
      // Default response for unrecognized queries
      response = "Thank you for your message. EkkoElevations33 provides innovative AI solutions to transform your business operations. Could you provide more details about what you're looking for so I can better assist you?";
    }
    
    return response;
  };
  
  // Send message function
  const sendMessage = async (message: string) => {
    // Add user message to the chat
    setMessages((prev) => [...prev, { sender: 'user', text: message }]);
    
    // Generate AI response
    const aiResponse = await generateResponse(message);
    
    // Simulate typing delay
    await simulateTyping(aiResponse);
    
    // Add AI response to the chat
    setMessages((prev) => [...prev, { sender: 'ai', text: aiResponse }]);
  };
  
  // Clear all messages
  const clearMessages = () => {
    setMessages([]);
  };
  
  return (
    <ChatbotContext.Provider
      value={{
        messages,
        sendMessage,
        isTyping,
        greeting,
        clearMessages
      }}
    >
      {children}
    </ChatbotContext.Provider>
  );
};

export const useChatbot = () => {
  const context = useContext(ChatbotContext);
  if (context === undefined) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
};