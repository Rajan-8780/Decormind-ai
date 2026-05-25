'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, MessageSquare, Mic, MicOff, Landmark, Compass, Bot, User, CornerDownLeft } from 'lucide-react';
import { storage, DesignProject, SAMPLE_PROJECT } from '@/lib/storage';

export default function Chat() {
  const [project, setProject] = useState<DesignProject | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [inputVal, setInputVal] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Voice speech state
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Sync active project and chat history
  useEffect(() => {
    const list = storage.getAllProjects();
    let activeProj = list.length > 0 ? list[0] : SAMPLE_PROJECT;
    setProject(activeProj);
    setMessages(activeProj.chatHistory || []);
  }, []);

  // Auto-scroll chats
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Speech Recognition setup (Web Speech API)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = 'en-IN'; // Optimized for Indian English/Hinglish accent pronunciations!

        rec.onstart = () => {
          setIsRecording(true);
          setSpeechError(null);
        };

        rec.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setInputVal(transcript);
          }
        };

        rec.onerror = (event: any) => {
          console.error('Speech recognition error', event.error);
          setSpeechError(`Voice input issue: ${event.error}`);
          setIsRecording(false);
        };

        rec.onend = () => {
          setIsRecording(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Speech Recognition is not supported in this browser. Please try Google Chrome.');
      return;
    }
    
    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSendMessage = async (e: any) => {
    e.preventDefault();
    if (!inputVal.trim() || !project || loading) return;

    const userText = inputVal.trim();
    setInputVal('');

    const newMsg = {
      role: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatHistory: updatedMessages,
          projectContext: project,
          newMessage: userText
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch reply from serverless chat endpoint');
      }

      const replyData = await response.json();

      const botMsg = {
        role: 'model',
        text: replyData.text,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      };

      const finalMessages = [...updatedMessages, botMsg];
      setMessages(finalMessages);

      // Save messages state back to active project localStorage
      const updatedProject = {
        ...project,
        chatHistory: finalMessages
      };
      setProject(updatedProject);
      storage.saveProject(updatedProject);

    } catch (err: any) {
      console.error('Error sending message:', err);
      setMessages([...updatedMessages, {
        role: 'model',
        text: 'I am having trouble connecting to the designer servers right now. Please check your network and GEMINI_API_KEY environment variable.',
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0"></div>

      {/* Main Grid: Chat UI (Left) + Context (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10 min-h-[calc(100vh-180px)]">
        
        {/* Left Side: Conversational Window */}
        <div className="lg:col-span-8 flex flex-col justify-between glass-panel border border-white/5 rounded-2xl overflow-hidden shadow-2xl relative">
          
          {/* Header */}
          <div className="p-5 border-b border-white/5 bg-white/1 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-500 to-brand-400 flex items-center justify-center shadow-gold-glow">
                <Bot className="w-5 h-5 text-dark-950 stroke-[2]" />
              </div>
              <div>
                <h2 className="title-font text-sm font-bold text-white">AI Architectural Consultant</h2>
                <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                  Context: {project?.roomType} • {project?.style}
                </p>
              </div>
            </div>
            {/* Visual Mini badge */}
            {project && (
              <img 
                src={project.redesignedImage} 
                className="w-12 h-9 object-cover rounded-md border border-white/10 hidden sm:block shadow-md"
                alt="Active redesign thumbnail"
              />
            )}
          </div>

          {/* Messages Flow Area */}
          <div className="flex-grow p-6 overflow-y-auto space-y-4 max-h-[50vh] lg:max-h-[60vh] scroll-smooth">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 p-10">
                <MessageSquare className="w-8 h-8 text-gold-500 animate-bounce" />
                <h4 className="title-font text-sm font-bold text-white">Start Your Design Consultation</h4>
                <p className="text-slate-400 text-xs max-w-xs leading-relaxed">
                  Ask follow-up questions such as: *"Suggest cheaper flooring,"* or *"What curtain colors match this cream sofa?"*
                </p>
              </div>
            ) : (
              messages.map((msg, index) => {
                const isBot = msg.role === 'model';
                return (
                  <div
                    key={index}
                    className={`flex items-start space-x-3.5 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}
                  >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isBot 
                        ? 'bg-gradient-to-tr from-gold-500 to-brand-500 text-dark-950 font-black' 
                        : 'bg-white/5 border border-white/10 text-slate-300'
                    }`}>
                      {isBot ? <Bot className="w-4 h-4 stroke-[2]" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Speech Bubble */}
                    <div className="space-y-1 max-w-[80%]">
                      <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                        isBot 
                          ? 'glass-card border border-white/5 text-slate-200' 
                          : 'bg-gradient-to-r from-gold-500 to-brand-500 text-dark-950 font-medium shadow-md'
                      }`}>
                        {msg.text}
                      </div>
                      <div className={`text-[9px] text-slate-500 ${isBot ? '' : 'text-right'}`}>
                        {msg.timestamp}
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Spinner loader indicator */}
            {loading && (
              <div className="flex items-start space-x-3.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-gold-500 to-brand-500 text-dark-950 flex items-center justify-center shrink-0 animate-spin">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl text-xs bg-white/2 border border-white/5 text-slate-400 flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce [animation-delay:0.4s]"></div>
                  <span className="font-mono tracking-widest pl-1">Consultant is typing...</span>
                </div>
              </div>
            )}
            <div ref={scrollRef}></div>
          </div>

          {/* Form input controls */}
          <div className="p-5 border-t border-white/5 bg-white/1 space-y-3">
            {speechError && (
              <div className="text-[10px] text-red-400 text-center animate-pulse">
                {speechError}
              </div>
            )}
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2.5">
              {/* Voice button */}
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`p-3.5 rounded-xl border flex items-center justify-center transition-all shrink-0 active:scale-90 ${
                  isRecording
                    ? 'bg-red-500/20 border-red-500/40 text-red-400 animate-pulse shadow-md'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300'
                }`}
                title="Speak to Assistant"
              >
                {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <div className="relative flex-grow">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={isRecording ? 'Listening to your speech...' : 'Type a follow-up (e.g. Can we place a desk in the corner?)'}
                  disabled={loading}
                  className="w-full pl-4 pr-12 py-3.5 rounded-xl text-xs glass-input focus:ring-0 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim() || loading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-gold-500 hover:bg-gold-600 text-dark-950 disabled:opacity-40 disabled:hover:bg-gold-500 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
            <div className="flex items-center justify-between text-[9px] text-slate-500 px-1">
              <span>Press enter to send</span>
              <span className="flex items-center"><CornerDownLeft className="w-2.5 h-2.5 mr-0.5" /> WebSpeech Enabled</span>
            </div>
          </div>

        </div>

        {/* Right Side: Active Project Context Sidebar */}
        <div className="lg:col-span-4 glass-panel border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-2xl space-y-6">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Compass className="w-4.5 h-4.5 text-gold-500" />
              <h3 className="title-font text-sm font-bold text-white">Active Makeover context</h3>
            </div>

            {project ? (
              <div className="space-y-5">
                {/* Concept Thumbnail image preview */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
                  <img 
                    src={project.redesignedImage} 
                    className="w-full h-full object-cover" 
                    alt="Active redesign layout"
                  />
                  <div className="absolute bottom-2 left-2 bg-dark-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[9px] font-bold text-gold-400 border border-white/5">
                    {project.roomType} • {project.style}
                  </div>
                </div>

                {/* Color Schemes mini wheel */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Space Colors</span>
                  <div className="flex gap-1.5 h-6">
                    {project.colorPalette.map((col, idx) => (
                      <div 
                        key={idx}
                        className="flex-grow rounded-sm border border-white/10"
                        style={{ backgroundColor: col.hex }}
                        title={`${col.name}: ${col.hex}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Budgets summaries */}
                <div className="space-y-2">
                  <div className="flex items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                    <Landmark className="w-3.5 h-3.5 text-gold-500 mr-1.5" />
                    <span>Cost Projections</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] bg-white/2 p-2.5 rounded-xl border border-white/5">
                    <div>
                      <span className="text-slate-500 block">Low</span>
                      <span className="text-slate-300 font-bold mt-0.5 block">
                        ₹{(project.budget.lowTotal / 1000).toFixed(0)}k
                      </span>
                    </div>
                    <div className="border-x border-white/5">
                      <span className="text-gold-400 block">Medium</span>
                      <span className="text-gold-400 font-extrabold mt-0.5 block">
                        ₹{(project.budget.mediumTotal / 1000).toFixed(0)}k
                      </span>
                    </div>
                    <div>
                      <span className="text-brand-300 block">Premium</span>
                      <span className="text-brand-300 font-bold mt-0.5 block">
                        ₹{(project.budget.premiumTotal / 1000).toFixed(0)}k
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-slate-500 text-xs py-10 text-center">
                No active designed room. Go to Studio to begin.
              </div>
            )}
          </div>

          {/* Quick FAQ info tips */}
          <div className="p-4 rounded-xl bg-white/2 border border-white/5 text-[10px] text-slate-400 leading-relaxed space-y-1.5">
            <span className="font-bold text-white block">✨ Interaction Guidelines:</span>
            <p>You can talk to me in English, Hindi, or Hinglish. Ask about wooden brands in India, PVC wall panels, or modular wardrobes!</p>
          </div>
        </div>

      </div>
    </div>
  );
}
