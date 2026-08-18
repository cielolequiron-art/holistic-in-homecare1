import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Bot, Send, User, Sparkles, Calendar, FileText, MapPin, RefreshCw, ChevronRight, ShieldCheck, PhoneCall, Building2, HeartHandshake } from 'lucide-react';

interface AiBookingChatbotProps {
  onTriggerBooking: (prefillService?: string) => void;
  onTriggerCarePlan: () => void;
  initialQuery?: string;
}

export const AiBookingChatbot: React.FC<AiBookingChatbotProps> = ({
  onTriggerBooking,
  onTriggerCarePlan,
  initialQuery,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: 'Hello! I am your Holistic Capacity & Care Assistant. I can help care organisations check workforce capacity, guide consumers on Support at Home (SaH) and NDIS options, or assist with service bookings across South Australia, Victoria and Darwin.\n\nHow can I help you today?',
      timestamp: 'Just now',
      quickActions: [
        { label: '🏢 Check Organisation Capacity', actionType: 'open_scheduler' },
        { label: '📋 Plan In-Home Support', actionType: 'generate_plan' },
        { label: '📍 Check Geographic Coverage', actionType: 'sa_region' },
        { label: '🩺 Nursing & Clinical Care Enquiry', actionType: 'select_service', payload: 'Wound Dressing' },
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialQuery) {
      handleSend(initialQuery);
    }
  }, [initialQuery]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/care-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({
            sender: m.sender,
            text: m.text,
          })),
        }),
      });

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || "Holistic In-Home Care works alongside care organisations and individuals to provide dependable care, nursing, and practical home support.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickActions: [
          { label: '📅 Check Capacity / Book', actionType: 'open_scheduler' },
          { label: '📄 Care Plan Studio', actionType: 'generate_plan' },
        ]
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'assistant',
          text: 'I am available to assist with care capacity, service inquiries, and bookings across SA, VIC, and Darwin.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          quickActions: [
            { label: '📅 Launch Capacity Booking', actionType: 'open_scheduler' },
          ]
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action: { label: string; actionType: string; payload?: string }) => {
    if (action.actionType === 'open_scheduler') {
      onTriggerBooking(action.payload);
    } else if (action.actionType === 'generate_plan') {
      onTriggerCarePlan();
    } else if (action.actionType === 'sa_region') {
      handleSend('What locations in South Australia, Victoria, and Darwin do you cover, and what is your service turnaround time?');
    } else if (action.actionType === 'select_service') {
      handleSend(`Tell me about your ${action.payload} services and how you work with care organisations or Support at Home care plans.`);
    }
  };

  return (
    <section id="ai-assistant" className="py-16 bg-[#FAF5ED] text-[#0C1E30] relative border-t border-[#E6E0D5]">
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-[#0D9488] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Capacity & Service Assistant</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
            Ask Holistic
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-normal">
            Instant guidance on workforce capacity, Support at Home (SaH) packages, NDIS requirements, and service scheduling across South Australia, Victoria and Darwin.
          </p>
        </div>

        {/* Chat Window Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#E6E0D5] shadow-xl overflow-hidden grid lg:grid-cols-12 min-h-[560px]">
          
          {/* Sidebar */}
          <div className="lg:col-span-4 bg-[#FAF8F5] p-6 border-b lg:border-b-0 lg:border-r border-[#E6E0D5] space-y-6 flex flex-col justify-between text-left">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#0C1E30] text-teal-300 flex items-center justify-center shadow-xs">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-[#0C1E30]">Holistic Assistant</h3>
                  <p className="text-[11px] text-[#0D9488] font-semibold">Active • SA, VIC & Darwin</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-[#E6E0D5] text-xs space-y-2 text-slate-700">
                <span className="font-bold text-[#0C1E30] block">Helpful For:</span>
                <ul className="space-y-1.5 text-[11px] text-slate-600">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0D9488] font-bold">✓</span> Provider capacity inquiries
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0D9488] font-bold">✓</span> Registered nursing & complex care
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0D9488] font-bold">✓</span> Support at Home & NDIS guidance
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#0D9488] font-bold">✓</span> Suburb coverage & response times
                  </li>
                </ul>
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="space-y-2.5 pt-4 border-t border-[#E6E0D5]">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Quick Actions:
              </span>
              <button
                onClick={() => onTriggerBooking()}
                className="w-full py-2.5 px-3.5 rounded-2xl bg-[#0C1E30] hover:bg-[#132d47] text-white font-bold text-xs flex items-center justify-between transition-all shadow-xs cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-teal-300" /> Check Service Capacity
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={onTriggerCarePlan}
                className="w-full py-2.5 px-3.5 rounded-2xl bg-white hover:bg-slate-50 text-[#0C1E30] border border-[#E6E0D5] font-semibold text-xs flex items-center justify-between transition-all cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#0D9488]" /> Care Plan Studio
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>

          {/* Main Chat Conversation */}
          <div className="lg:col-span-8 flex flex-col h-[500px] lg:h-auto justify-between bg-white text-left">
            
            {/* Messages Feed */}
            <div className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1 text-xs sm:text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'assistant' && (
                    <div className="w-8 h-8 rounded-xl bg-[#FAF5ED] border border-[#E6E0D5] flex items-center justify-center text-[#0D9488] shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[85%] space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-[#0C1E30] text-white p-3.5 rounded-2xl rounded-tr-xs shadow-xs'
                      : 'bg-[#FAF8F5] border border-[#E6E0D5] text-slate-800 p-4 rounded-2xl rounded-tl-xs shadow-xs'
                  }`}>
                    <div className="whitespace-pre-wrap leading-relaxed font-normal">
                      {msg.text}
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span>{msg.timestamp}</span>
                    </div>

                    {/* Quick Action Buttons */}
                    {msg.quickActions && msg.quickActions.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E6E0D5] mt-2">
                        {msg.quickActions.map((qa, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleQuickAction(qa)}
                            className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#FAF5ED] text-[#0C1E30] border border-[#E6E0D5] text-[11px] font-semibold transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <span>{qa.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-[#FAF5ED] border border-[#E6E0D5] flex items-center justify-center text-slate-600 shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 text-[#0D9488] text-xs py-2 font-medium">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Holistic Assistant is processing your query...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 sm:p-4 bg-[#FAF8F5] border-t border-[#E6E0D5]">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about workforce capacity, services, or locations..."
                  className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#E6E0D5] text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-[#0D9488] font-medium"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="px-4 py-3 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold transition-all disabled:opacity-50 flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
