import { createClient } from '@supabase/supabase-js';

// These would typically come from environment variables
// For now, we'll use empty strings since the Supabase setup is incomplete
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// AI Tutor function integration
export const callAITutor = async (message: string, conversationHistory: Array<{role: 'user' | 'assistant', content: string}> = []) => {
  try {
    // Use direct fetch instead of supabase.functions.invoke for better reliability
    const response = await fetch(`${supabaseUrl}/functions/v1/ai-tutor-chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseAnonKey}`,
        'apikey': supabaseAnonKey
      },
      body: JSON.stringify({
        message,
        conversationHistory
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Tutor HTTP error:', response.status, errorText);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    return result?.data;
  } catch (error) {
    console.error('Failed to call AI Tutor:', error);
    throw error;
  }
};