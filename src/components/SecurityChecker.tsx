import React, { useState } from 'react';
import { VerificationResult } from '../types';
import { ShieldAlert, ShieldCheck, Search, Phone, Mail, Globe, CheckCircle2, XCircle, AlertTriangle, ExternalLink, MessageSquare } from 'lucide-react';

export const SecurityChecker: React.FC = () => {
  const [inputQuery, setInputQuery] = useState('0831-505 37117');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>({
    query: '0831-505 37117',
    isOfficial: false,
    type: 'PHONE',
    statusLabel: 'PERINGATAN SANGAT BERBAHAYA / FAKE CALL CENTER',
    details: "Nomor '0831-505 37117' adalah nomor telepon seluler pribadi (08xx). Bank Permata TIDAK PERNAH menggunakan nomor seluler biasa untuk layanan pelanggan Call Center/PermataTel.",
    warningMessage: 'Modus penipuan sering menggunakan pesan broadcast / SMS yang mengklaim bantuan transfer pending dari nomor seluler biasa. Jangan pernah berikan Kode OTP, PIN, Passcode, atau kata sandi Anda!',
    officialAlternative: 'PermataTel Call Center Resmi: 1500111 / 1500112'
  });

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery) return;
    setLoading(true);

    try {
      const res = await fetch('/api/verify-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact: inputQuery })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({
        query: inputQuery,
        isOfficial: false,
        type: 'UNKNOWN',
        statusLabel: 'PERINGATAN TIDAK TERVERIFIKASI',
        details: 'Kontak tidak terdaftar di direktori resmi Bank Permata.',
        warningMessage: 'Segera hubungi 1500111 untuk konfirmasi resmi.',
        officialAlternative: 'PermataTel 1500111'
      });
    } finally {
      setLoading(false);
    }
  };

  const sampleQueries = [
    { label: '0831-505 37117 (Nomor Mencurigakan)', value: '0831-505 37117' },
    { label: '1500111 (PermataTel Resmi)', value: '1500111' },
    { label: '1500112 (Permata Priority)', value: '1500112' },
    { label: 'care@permatabank.co.id (Email Resmi)', value: 'care@permatabank.co.id' },
    { label: '0812-3456-7890 (Contoh Nomor HP)', value: '0812-3456-7890' }
  ];

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 p-6 sm:p-8 rounded-2xl text-white shadow-xl border border-amber-500/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Verifikasi Keamanan PermataCare</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Cek Keaslian Call Center & Anti-Phishing
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Marak oknum membagikan nomor seluler HP (seperti 0831, 0812, dll) di medsos atau SMS yang pura-pura membantu transfer pending. Periksa nomor atau kontak di sini sebelum menghubungi!
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl text-xs space-y-1 self-stretch md:self-auto min-w-[240px]">
            <div className="text-amber-400 font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Satu-Satunya Call Center Resmi:</span>
            </div>
            <div className="text-xl font-black text-white font-mono">1500-111</div>
            <div className="text-slate-400">Layanan Pelanggan PermataTel 24 Jam</div>
          </div>
        </div>
      </div>

      {/* Main Checker Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Search Input Box */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-5 h-5 text-emerald-600" />
              <span>Verifikasi Nomor / Kontak</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Masukkan nomor telepon, WhatsApp, atau email yang Anda terima untuk diperiksa sistem keamanan.
            </p>
          </div>

          <form onSubmit={handleCheck} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Nomor Telepon / Email / Kontak
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Contoh: 0831-505 37117 atau 1500111"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-mono font-medium text-slate-800"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-2 top-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm"
                >
                  {loading ? 'Memeriksa...' : 'Periksa'}
                </button>
              </div>
            </div>

            {/* Preset Example Queries */}
            <div>
              <div className="text-xs text-slate-500 font-semibold mb-2">Uji Coba Contoh Kontak:</div>
              <div className="flex flex-wrap gap-2">
                {sampleQueries.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setInputQuery(item.value);
                    }}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${
                      inputQuery === item.value
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </form>

          {/* Verification Result Box */}
          {result && (
            <div
              className={`p-6 rounded-2xl border-2 space-y-4 transition-all ${
                result.isOfficial
                  ? 'bg-emerald-50/80 border-emerald-500 text-emerald-950'
                  : 'bg-rose-50/90 border-rose-500 text-rose-950'
              }`}
            >
              <div className="flex items-start gap-3">
                {result.isOfficial ? (
                  <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-xs font-black uppercase tracking-wider opacity-75">
                    {result.statusLabel}
                  </div>
                  <div className="text-xl font-extrabold mt-0.5 font-mono">
                    {result.query}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed font-medium">
                {result.details}
              </p>

              {result.warningMessage && (
                <div className="bg-white/80 p-3.5 rounded-xl border border-rose-200 text-rose-900 text-xs space-y-1">
                  <div className="font-bold flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>PERINGATAN PHISHING & PENIPUAN:</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {result.warningMessage}
                  </p>
                </div>
              )}

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold">
                <span>Saluran Resmi Yang Disarankan:</span>
                <span className="text-emerald-800 font-bold bg-white px-2.5 py-1 rounded-md border border-emerald-300">
                  {result.officialAlternative || 'PermataTel 1500111'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Directory of Official Bank Permata Contacts */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>Daftar Saluran Komunikasi Resmi Bank Permata</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Gunakan HANYA saluran resmi berikut untuk menyampaikan masalah transaksi atau klaim bantuan.
              </p>
            </div>

            <div className="space-y-3">
              {/* Call Center Reguler */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">PermataTel Call Center (24 Jam)</div>
                    <div className="text-base font-extrabold text-slate-900 font-mono">1500111</div>
                  </div>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-bold">Resmi</span>
              </div>

              {/* Call Center Priority */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Permata Priority / Preferred</div>
                    <div className="text-base font-extrabold text-slate-900 font-mono">1500112</div>
                  </div>
                </div>
                <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-bold">Priority</span>
              </div>

              {/* Email Resmi */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Email Pengaduan Resmi</div>
                    <div className="text-sm font-bold text-slate-900 font-mono">care@permatabank.co.id</div>
                  </div>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full font-bold">Email</span>
              </div>

              {/* Official Website */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Website Resmi</div>
                    <div className="text-sm font-bold text-slate-900 font-mono">www.permatabank.com</div>
                  </div>
                </div>
                <a
                  href="https://www.permatabank.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-purple-700 hover:underline font-bold flex items-center gap-1"
                >
                  <span>Buka</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Official App */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Aplikasi Mobile Banking</div>
                    <div className="text-sm font-bold text-slate-900">PermataMobile X</div>
                  </div>
                </div>
                <span className="text-xs bg-teal-100 text-teal-800 px-2.5 py-1 rounded-full font-bold">App Resmi</span>
              </div>
            </div>

            {/* Ciri-ciri Penipuan Checklist */}
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 space-y-2 text-xs">
              <div className="font-bold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Ciri-Ciri Modus Penipuan Atas Nama Permata:</span>
              </div>
              <ul className="space-y-1.5 text-amber-950 pl-1">
                <li>• Menghubungi dari nomor seluler HP (08xx, misal 0831-505 37117) via Call/WhatsApp.</li>
                <li>• Meminta Kode OTP, Mobile Banking Passcode, PIN, atau Nomor CVC/CVV Kartu Kredit.</li>
                <li>• Mengarahkan untuk mengklik link APK tidak dikenal melalui pesan instan.</li>
                <li>• Mengaku bisa mempercepat transfer pending dengan biaya administrasi via transfer lain.</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
