import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Loader2, Lightbulb } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { callAITutor } from '../lib/supabase';
import { ChatMessage } from '../types/calculator';

interface AITutorChatProps {
  className?: string;
}

const AITutorChat: React.FC<AITutorChatProps> = ({ className = '' }) => {
  const { tutorOpen, setTutorOpen } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Merhaba! Ben AI Matematik Öğretmeninizim. Size matematik, fizik, kimya ve bu web sitesindeki tüm hesap makineleri konusunda yardımcı olmak için burayım. Bugün ne öğrenmek istersiniz?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleOpenAITutor = () => {
      setTutorOpen(true);
    };

    window.addEventListener('openAITutor', handleOpenAITutor);
    
    return () => {
      window.removeEventListener('openAITutor', handleOpenAITutor);
    };
  }, [setTutorOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (tutorOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [tutorOpen]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Prepare conversation history for the API
      const conversationHistory = messages.slice(1).map(msg => ({ // Skip the initial welcome message
        role: msg.role,
        content: msg.content
      }));

      const response = await callAITutor(userMessage.content, conversationHistory);
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.message,
        timestamp: response.timestamp
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('AI Tutor error:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Özür dilerim, şu anda yanıt vermekte zorluk yaşıyorum. Lütfen bir dakika sonra tekrar deneyin.",
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestedQuestions = [
    "Kuadratik denklemleri nasıl çözerim?",
    "Kuadratik formülü adım adım açıkla",
    "Ortalama ile medyan arasındaki fark nedir?",
    "Bileşik faiz nasıl hesaplanır?",
    "Türevleri anlamama yardım et"
  ];

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  if (!tutorOpen) {
    return (
      <button
        onClick={() => setTutorOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-105 ${className}`}
        title="AI Öğretmeni Aç"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-2xl w-96 h-[500px] flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-600 bg-green-50 dark:bg-gray-700 rounded-t-lg">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-green-500 to-blue-600 p-2 rounded-full">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">AI Matematik Öğretmeni</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Her zaman yardıma hazır</p>
          </div>
        </div>
        <button
          onClick={() => setTutorOpen(false)}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-3 ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div className={`p-2 rounded-full ${message.role === 'user' ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-700'}`}>
              {message.role === 'user' ? (
                <User className="h-4 w-4 text-green-600 dark:text-green-400" />
              ) : (
                <Bot className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              )}
            </div>
            <div className={`max-w-[75%] p-3 rounded-lg ${
              message.role === 'user'
                ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white ml-auto'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
            }`}>
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <p className={`text-xs mt-1 opacity-70 ${
                message.role === 'user' ? 'text-white' : 'text-gray-500 dark:text-gray-400'
              }`}>
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">
              <Bot className="h-4 w-4 text-gray-600 dark:text-gray-300" />
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <Loader2 className="h-4 w-4 animate-spin text-gray-600 dark:text-gray-300" />
                <span className="text-sm text-gray-600 dark:text-gray-300">Düşünüyor...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions (only show when no conversation yet) */}
      {messages.length <= 1 && (
        <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-600">
          <div className="flex items-center space-x-2 mb-2">
            <Lightbulb className="h-4 w-4 text-yellow-500" />
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Önerilen sorular:</span>
          </div>
          <div className="space-y-1">
            {suggestedQuestions.slice(0, 2).map((question, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedQuestion(question)}
                className="text-xs text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 block truncate w-full text-left"
              >
                • {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-600">
        <div className="flex items-center space-x-2">
          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Matematik hakkında bir şey sorun..."
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isLoading}
            className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white p-2 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutorChat;