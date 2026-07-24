import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Send, Bot, User, RefreshCw, Sparkles, ShieldCheck, HelpCircle } from 'lucide-react';

export const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: 'Halo! Saya PermataCare AI Assistant. Ada yang bisa saya bantu terkait transaksi atau transfer pending sementara Anda?\n\nAnda dapat menanyakan hal-hal seperti:\n- Kenapa transfer BI-FAST/Online saya berstatus pending?\n- Berapa lama waktu pengembalian dana (auto-reversal)?\n- Apakah nomor 0831-505 37117 nomor resmi Call Center Permata?\n- Cara membuat laporan resmi ke PermataTel 1500111.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-6).map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      const data = await res.json();
      const replyText = data.reply || data.fallbackReply || "Mohon maaf, terjadi kendala saat memproses tanggapan. Silakan hubungi PermataTel 1500111 untuk bantuan cepat.";

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: 'Mohon maaf, koneksi ke asisten AI mengalami gangguan sementara. Untuk bantuan mendesak, silakan langsung hubungi Call Center PermataTel di 1500111.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "Transfer BI-FAST pending & saldo terpotong, apa solusinya?",
    "Berapa lama proses pengembalian dana jika gagal transfer?",
    "Apakah 0831-505 37117 nomor telepon resmi PermataTel?",
    "Bagaimana cara cek mutasi rekening di PermataMobile X?"
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl text-white border border-emerald-900/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Asisten AI Cerdas PermataCare</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white">
            Konsultasi Layanan & Solusi Transfer 24/7
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Tanyakan langsung seputar kendala transfer pending, verifikasi nomor Call Center, jam operasional kliring, dan prosedur klaim resmi.
          </p>
        </div>

        <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 text-xs text-slate-300 flex items-center gap-2 shrink-0">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>Resmi & Terenkripsi</span>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg flex flex-col h-[580px] overflow-hidden">
        
        {/* Chat Messages Box */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-sm shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600'
                    : 'bg-gradient-to-br from-slate-900 to-teal-900 border border-emerald-500/30'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 text-emerald-400" />}
              </div>

              <div
                className={`max-w-[82%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm space-y-2 ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div
                  className={`text-[10px] text-right font-mono ${
                    msg.sender === 'user' ? 'text-emerald-100' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-emerald-400 shrink-0">
                <Bot className="w-5 h-5 animate-bounce" />
              </div>
              <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none text-xs text-slate-500 flex items-center gap-2 shadow-sm">
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                <span>PermataCare AI sedang memproses jawaban Anda...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center gap-2 overflow-x-auto scrollbar-none text-xs">
          <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
          <span className="text-slate-500 font-semibold shrink-0">Contoh Pertanyaan:</span>
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              disabled={loading}
              className="bg-white hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors shrink-0 whitespace-nowrap"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Box */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ketik pertanyaan Anda seputar transfer pending Permata di sini..."
              disabled={loading}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-3 sm:px-5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md disabled:opacity-40 flex items-center gap-2 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Kirim</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
