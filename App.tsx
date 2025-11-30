import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import MessageItem from './components/MessageItem';
import InputArea from './components/InputArea';
import SuggestedQueries from './components/SuggestedQueries';
import { sendMessageToGemini, initializeChat } from './services/gemini';
import { Message, LatLng, Language } from './types';
import { DEFAULT_LOCATION, UI_TEXT } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState<LatLng>(DEFAULT_LOCATION);
  const [language, setLanguage] = useState<Language>('en');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chat and get location on mount
  useEffect(() => {
    initializeChat(language);

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.log("Geolocation denied or error, using default", error);
        }
      );
    }
  }, []);

  // Re-initialize chat when language changes
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    initializeChat(newLang);
    // Optional: You could clear messages here if you wanted a fresh start
    // setMessages([]); 
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    // Optimistic User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await sendMessageToGemini(text, location);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.text,
        timestamp: new Date(),
        groundingMetadata: response.groundingMetadata
      };
      
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: UI_TEXT[language].connectionError,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const t = UI_TEXT[language];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header language={language} setLanguage={handleLanguageChange} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-6 pb-32">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            
            {/* Redesigned Icon: Seoul Travel Theme */}
            <div className="relative mb-8 group cursor-default">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full scale-75 group-hover:scale-110 transition-all duration-500"></div>
              
              {/* Main Container */}
              <div className="relative w-28 h-28 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl shadow-xl flex items-center justify-center transform -rotate-3 group-hover:rotate-0 transition-all duration-500 border-[4px] border-white ring-1 ring-blue-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-14 h-14 text-white drop-shadow-md">
                  {/* Stylized Palace Roof (Gyeongbokgung) */}
                  <path d="M2 10c0-3 4.5-6 10-6s10 3 10 6" />
                  <path d="M2 10h20" />
                  {/* Building Body */}
                  <path d="M5 10v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9" />
                  {/* Gate */}
                  <path d="M9 21v-4a3 3 0 0 1 6 0v4" />
                </svg>
                
                {/* Floating Travel Badge (Plane) */}
                <div className="absolute -top-4 -right-4 bg-white text-rose-500 p-2.5 rounded-full shadow-lg border border-rose-50 transform rotate-12 group-hover:rotate-45 group-hover:scale-110 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                  </svg>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-2">{t.welcomeTitle}</h2>
            <p className="text-slate-500 max-w-md mb-8">
              {t.welcomeText}
            </p>
            <SuggestedQueries onSelect={handleSendMessage} language={language} />
          </div>
        ) : (
          <div className="flex flex-col">
            {messages.map((msg) => (
              <MessageItem key={msg.id} message={msg} language={language} />
            ))}
            {isLoading && (
              <div className="flex justify-start mb-6">
                 <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-none p-4 shadow-sm">
                    <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      <InputArea onSend={handleSendMessage} disabled={isLoading} language={language} />
    </div>
  );
};

export default App;