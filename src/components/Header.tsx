import React, { useState } from 'react';
import { PhoneCall, ShieldAlert, CheckCircle2, AlertTriangle, ExternalLink, Copy, Check } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [copiedNumber, setCopiedNumber] = useState(false);

  const handleCopyCallCenter = () => {
    navigator.clipboard.writeText('1500111');
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  return (
    <header className="bg-slate-900 text-white border-b border-emerald-800/40 sticky top-0 z-50 shadow-lg">
      {/* Security Alert Bar for Fake Call Center Warning */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-xs sm:text-sm text-amber-200">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 animate-pulse" />
            <span>
              <strong>Peringatan Keamanan:</strong> Call Center Resmi PermataTel adalah <strong>1500111</strong>. Hati-hati terhadap nomor seluler HP (08xx) seperti 0831-505 37117 yang mengaku sebagai bantuan resmi.
            </span>
          </div>
          <button
            onClick={() => setActiveTab('security')}
            className="text-amber-300 underline hover:text-white font-semibold flex items-center gap-1 text-xs shrink-0"
          >
            <span>Cek Keamanan Kontak</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Header Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white font-bold text-2xl shadow-md border border-emerald-400/30">
              P
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
                  Permata<span className="text-emerald-400">Care</span>
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Bantuan Resmi
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Pusat Solusi Transfer Pending & Layanan Pelanggan Bank Permata
              </p>
            </div>
          </div>

          {/* Quick Contact & Hotline */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-2.5 px-4 flex items-center gap-3 shadow-inner">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  PermataTel (Call Center 24 Jam)
                </div>
                <div className="text-lg font-bold text-emerald-400 tracking-wide flex items-center gap-2">
                  <span>1500-111</span>
                  <button
                    onClick={handleCopyCallCenter}
                    className="p-1 rounded hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                    title="Salin Nomor PermataTel"
                  >
                    {copiedNumber ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            <a
              href="tel:1500111"
              className="hidden sm:flex bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Panggil 1500111</span>
            </a>
          </div>

        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 mt-6 overflow-x-auto pb-2 scrollbar-none border-t border-slate-800 pt-3">
          <button
            onClick={() => setActiveTab('diagnostic')}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'diagnostic'
                ? 'bg-emerald-600 text-white shadow-md font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>🔍 Solusi Transfer Pending</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'security'
                ? 'bg-emerald-600 text-white shadow-md font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span>Verifikasi Call Center & Keamanan</span>
          </button>

          <button
            onClick={() => setActiveTab('ai-assistant')}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'ai-assistant'
                ? 'bg-emerald-600 text-white shadow-md font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>💬 Tanya PermataCare AI</span>
          </button>

          <button
            onClick={() => setActiveTab('complaint')}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'complaint'
                ? 'bg-emerald-600 text-white shadow-md font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>📝 Pengaduan Laporan Resmi</span>
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 ${
              activeTab === 'guide'
                ? 'bg-emerald-600 text-white shadow-md font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <span>📚 Panduan Transfer & Jam Kliring</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
