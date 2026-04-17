'use client'

import React, { useState, useRef, useEffect } from 'react';

// --- CONFIGURATION ---
const API_BASE_URL = 'https://tibia-eradicate-starless.ngrok-free.dev';

interface ProMalikerChatProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function ProMalikerChat({ isOpen, onClose }: ProMalikerChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [mode, setMode] = useState<'chat' | 'voice'>('chat');
  const [isRecording, setIsRecording] = useState(false);
  const [input, setInput] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // --- CORE FUNCTIONS (VERBATIM) ---

  const speakText = async (text: string) => {
    if (!text || isSpeaking) return;
    try {
      setIsSpeaking(true);
      const response = await fetch(`${API_BASE_URL}/tts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({ text })
      });

      if (!response.ok) throw new Error('TTS failed');

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);

      audio.onended = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(url);
      };

      audio.onerror = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(url);
      };

      await audio.play();
    } catch (err) {
      setIsSpeaking(false);
    }
  };

  const sendMessage = async (content: string) => {
    if (!content?.trim()) return;
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({ prompt: content.trim() })
      });

      if (!response.ok) throw new Error('Chat failed');

      const data = await response.json();
      const reply = data.reply;

      setMessages((prev) => [
        ...prev,
        { role: 'user', content },
        { role: 'assistant', content: reply }
      ]);

      await speakText(reply);
    } catch (err) {
      alert("عذراً يا ليكر، واجهنا مشكلة في الاتصال");
    } finally {
      setLoading(false);
    }
  };

  const sendAudioToASR = async (audioBlob: Blob) => {
    try {
      setLoading(true);
      const formData = new FormData();
      // Send as webm for proper Arabic recognition
      formData.append('file', audioBlob, 'audio.webm');

      const response = await fetch(`${API_BASE_URL}/asr`, {
        method: 'POST',
        headers: { 'ngrok-skip-browser-warning': 'true' },
        body: formData
      });

      if (!response.ok) throw new Error('ASR failed');

      const data = await response.json();
      const text = data.text;

      // Validate Arabic text response
      if (!text || text.trim() === '' || /^[A-Za-z\s]+$/.test(text)) {
        // If empty or English-only, show Arabic error
        alert("ما قدرت أسمعك بوضوح، حاول مرة ثانية");
        return;
      }

      await sendMessage(text);
    } catch (err) {
      alert("عذراً يا ليكر، واجهنا مشكلة في الاتصال");
    } finally {
      setLoading(false);
    }
  };

  // --- RECORDING LOGIC (WEBM/OPUS FOR ARABIC ASR) ---

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Use webm/opus format for better Arabic speech recognition
      const mimeType = 'audio/webm;codecs=opus';
      const options = MediaRecorder.isTypeSupported(mimeType) 
        ? { mimeType } 
        : {};
      
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      setIsRecording(true);

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        // Create blob with webm type for Arabic ASR
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await sendAudioToASR(audioBlob);
        setIsRecording(false);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
    } catch (err) {
      alert("يرجى تفعيل الميكروفون");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
  };

  // --- UI RENDERING ---

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col h-screen bg-[#0b0e14] text-white font-sans" dir="rtl">
      {/* Header & Toggle */}
      <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-[#151921]">
        <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">✕</button>
        <h1 className="text-xl font-bold text-blue-400">برو معليكر</h1>
        <div className="flex bg-[#1f2530] rounded-full p-1">
          <button 
            onClick={() => setMode('chat')}
            className={`px-4 py-1 rounded-full transition ${mode === 'chat' ? 'bg-blue-600' : ''}`}
          >شات</button>
          <button 
            onClick={() => setMode('voice')}
            className={`px-4 py-1 rounded-full transition ${mode === 'voice' ? 'bg-blue-600' : ''}`}
          >��وت</button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0b0e14]">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8">مرحباً يا ليكر، كيف أقدر أساعدك اليوم؟</div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl ${
              msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-[#1f2530] text-gray-200 rounded-bl-none'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-gray-500 text-sm animate-pulse">ليكر يفكر...</div>}
        {isSpeaking && <div className="text-blue-400 text-sm animate-pulse">جاري تشغيل الرد الصوتي...</div>}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-10 pb-12 border-t border-gray-800 bg-[#151921]">
        {mode === 'chat' ? (
          <div className="flex gap-2 max-w-3xl mx-auto mb-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !loading) {
                  sendMessage(input);
                  setInput('');
                }
              }}
              placeholder="اكتب رسالتك يا ليكر..."
              className="flex-1 bg-[#1f2530] border-none rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              disabled={loading}
            />
            <button
              onClick={() => {
                if (!loading && input.trim()) {
                  sendMessage(input);
                  setInput('');
                }
              }}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 rounded-xl text-white disabled:bg-gray-600"
            >
              إرسال
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center pb-6">
            <p className="mb-4 text-gray-400 text-sm">{isRecording ? "اسمعك.. ارفع يدك للإرسال" : "اضغط مطولاً للتحدث"}</p>
            <button
              className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                isRecording ? 'bg-red-600 scale-110 shadow-[0_0_20px_rgba(220,38,38,0.5)]' : 'bg-blue-600 hover:bg-blue-500'
              }`}
              onMouseDown={startRecording}
              onMouseUp={stopRecording}
              onTouchStart={startRecording}
              onTouchEnd={stopRecording}
              disabled={loading}
            >
              <span className="text-3xl">{isRecording ? '⏹' : '🎤'}</span>
            </button>
            {loading && <p className="mt-4 text-gray-400 text-sm">جاري المعالجة...</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProMalikerChat;
