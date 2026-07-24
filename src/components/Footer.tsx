import React from 'react';
import { ShieldCheck, PhoneCall, Mail, Globe, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-16 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-lg">
                P
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Permata<span className="text-emerald-400">Care</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Pusat informasi resmi, diagnosa transfer pending sementara, dan verifikasi layanan pelanggan Bank Permata.
            </p>
          </div>

          {/* Official Call Center */}
          <div className="space-y-2">
            <h5 className="font-bold text-white uppercase tracking-wider text-[11px]">PermataTel Call Center</h5>
            <div className="space-y-1.5 text-slate-300">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-bold text-white font-mono">1500111</span> (Nasabah Reguler 24/7)
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-bold text-white font-mono">1500112</span> (Permata Priority)
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-slate-400" />
                <span>+6221 29850611 (Luar Negeri)</span>
              </div>
            </div>
          </div>

          {/* Official Digital Channels */}
          <div className="space-y-2">
            <h5 className="font-bold text-white uppercase tracking-wider text-[11px]">Saluran Digital Resmi</h5>
            <div className="space-y-1.5 text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span className="font-mono text-xs">care@permatabank.co.id</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-purple-400" />
                <a href="https://www.permatabank.com" target="_blank" rel="noreferrer" className="hover:underline text-xs">
                  www.permatabank.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>PermataMobile X App</span>
              </div>
            </div>
          </div>

          {/* Security & Regulatory Disclaimer */}
          <div className="space-y-2">
            <h5 className="font-bold text-white uppercase tracking-wider text-[11px]">Keamanan & Regulasi</h5>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Terdaftar & Diawasi OJK</span>
              </div>
              <p className="leading-normal">
                PT Bank Permata Tbk terdaftar dan diawasi oleh Otoritas Jasa Keuangan (OJK) serta merupakan peserta penjaminan LPS.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright and anti-phishing disclaimer */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © 2026 PT Bank Permata Tbk. Seluruh Hak Cipta Dilindungi.
          </div>
          <div className="text-amber-400/80 bg-amber-950/30 px-3 py-1 rounded border border-amber-900/40 text-[10px]">
            Hati-hati terhadap penipuan! Bank Permata tidak pernah meminta PIN, OTP, atau Password Anda.
          </div>
        </div>

      </div>
    </footer>
  );
};
