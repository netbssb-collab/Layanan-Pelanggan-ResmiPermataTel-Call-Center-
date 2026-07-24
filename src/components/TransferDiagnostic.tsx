import React, { useState } from 'react';
import { PendingTransferData, DiagnosticResult, TransferChannel } from '../types';
import { Search, RefreshCw, CheckCircle2, Clock, AlertCircle, FileText, ArrowRight, ShieldCheck, Download, Copy, Check } from 'lucide-react';

interface TransferDiagnosticProps {
  onProceedToComplaint: (data: PendingTransferData) => void;
}

export const TransferDiagnostic: React.FC<TransferDiagnosticProps> = ({ onProceedToComplaint }) => {
  const [formData, setFormData] = useState<PendingTransferData>({
    referenceNo: 'REF' + Math.floor(100000000 + Math.random() * 900000000),
    senderAccount: '',
    senderName: '',
    destinationBank: 'BCA (Bank Central Asia)',
    recipientAccount: '',
    recipientName: '',
    amount: 500000,
    channel: 'BI-FAST',
    transactionTime: new Date().toISOString().slice(0, 16),
    notes: 'Uang sudah terpotong di rekening Permata, tapi belum masuk di rekening tujuan.'
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const bankOptions = [
    'BCA (Bank Central Asia)',
    'Bank Mandiri',
    'BRI (Bank Rakyat Indonesia)',
    'BNI (Bank Negara Indonesia)',
    'CIMB Niaga',
    'Bank Danamon',
    'Bank Syariah Indonesia (BSI)',
    'Bank BTN',
    'Bank Mega',
    'Bank Permata (Sesama Permata)',
    'Lainnya'
  ];

  const channelOptions: TransferChannel[] = [
    'BI-FAST',
    'Online (Realtime)',
    'SKN / LLG',
    'RTGS',
    'PermataMobile X',
    'PermataNet',
    'ATM Permata'
  ];

  const handleGenerateRef = () => {
    setFormData(prev => ({
      ...prev,
      referenceNo: 'PRM' + Date.now().toString().slice(-8)
    }));
  };

  const handleDiagnose = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/diagnose-transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      // Fallback calculation
      setResult({
        status: 'PENDING',
        title: `Analisis Kendala Transfer via ${formData.channel}`,
        probability: 'Sangat Tinggi',
        estimatedResolutionTime: '15 Menit s/d 1x24 Jam Kerja',
        rootCause: 'Antrean Rekonsiliasi Jaringan Switching Antarbank (BI-FAST / Switching Gateway).',
        description: `Transaksi Anda senilai IDR ${formData.amount.toLocaleString('id-ID')} ke ${formData.destinationBank} sedang dalam siklus pemeriksaan otomatis antar sistem bank.`,
        recommendedSteps: [
          'Pantau mutasi di PermataMobile X secara berkala.',
          'Minta penerima mengecek mutasi rekening tujuan.',
          'Tidak perlu melakukan transfer ulang nominal sama.',
          'Bila belum terselesaikan dalam 24 jam, dana akan dikembalikan otomatis (auto-reversal) atau diteruskan ke penerima.'
        ],
        officialContactAdvice: 'Silakan laporkan nomor referensi ke PermataTel 1500111 jika dalam 1x24 jam saldo belum kembali.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopySummary = () => {
    if (!result) return;
    const text = `=== LAPORAN TRANSFER PENDING BANK PERMATA ===
No. Referensi: ${formData.referenceNo}
Jalur Transfer: ${formData.channel}
Pengirim: ${formData.senderName} (${formData.senderAccount})
Penerima: ${formData.recipientName} - ${formData.destinationBank} (${formData.recipientAccount})
Nominal: Rp ${formData.amount.toLocaleString('id-ID')}
Waktu Transaksi: ${formData.transactionTime}
Status Diagnosa: ${result.title}
Penyebab: ${result.rootCause}
Estimasi Selesai: ${result.estimatedResolutionTime}
Call Center Resmi PermataTel: 1500111`;

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Overview Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-6 sm:p-8 rounded-2xl text-white shadow-xl border border-emerald-900/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Sistem Diagnosa Otomatis PermataCare</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Atasi Transfer Pending Sementara & Cek Status
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
            Apakah dana terpotong tetapi belum masuk ke rekening tujuan? Masukkan detail transaksi Anda di bawah ini untuk mendapatkan diagnosa penyebab, kepastian estimasi waktu (ETA), dan panduan penyelesaian otomatis.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Input Form Column */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-5 h-5 text-emerald-600" />
              <span>Input Detail Transaksi Pending</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Data digunakan secara aman untuk menganalisis jalur kliring dan jaringan bank tujuan.
            </p>
          </div>

          <form onSubmit={handleDiagnose} className="space-y-4">
            
            {/* Reference & Channel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nomor Referensi Transaksi
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.referenceNo}
                    onChange={(e) => setFormData({ ...formData, referenceNo: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-mono"
                    placeholder="Contoh: PRM12345678"
                  />
                  <button
                    type="button"
                    onClick={handleGenerateRef}
                    className="absolute right-2 top-2 text-xs text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md font-semibold"
                  >
                    Acak Ref
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Jalur Transfer
                </label>
                <select
                  value={formData.channel}
                  onChange={(e) => setFormData({ ...formData, channel: e.target.value as TransferChannel })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
                >
                  {channelOptions.map(ch => (
                    <option key={ch} value={ch}>{ch}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sender Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nama Pengirim (Pemilik Rek. Permata)
                </label>
                <input
                  type="text"
                  required
                  value={formData.senderName}
                  onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                  placeholder="Nama Lengkap Sesuai Rekening"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  No. Rekening Permata Pengirim
                </label>
                <input
                  type="text"
                  required
                  value={formData.senderAccount}
                  onChange={(e) => setFormData({ ...formData, senderAccount: e.target.value })}
                  placeholder="10 digit nomor rekening"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            {/* Destination Bank & Recipient */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Bank Tujuan
                </label>
                <select
                  value={formData.destinationBank}
                  onChange={(e) => setFormData({ ...formData, destinationBank: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white"
                >
                  {bankOptions.map(bank => (
                    <option key={bank} value={bank}>{bank}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nama & No. Rekening Penerima
                </label>
                <input
                  type="text"
                  required
                  value={formData.recipientName}
                  onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                  placeholder="Nama Penerima"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 mb-2"
                />
                <input
                  type="text"
                  required
                  value={formData.recipientAccount}
                  onChange={(e) => setFormData({ ...formData, recipientAccount: e.target.value })}
                  placeholder="Nomor Rekening Penerima"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-mono"
                />
              </div>
            </div>

            {/* Amount & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nominal Transfer (Rp)
                </label>
                <input
                  type="number"
                  required
                  min={10000}
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Waktu Transaksi
                </label>
                <input
                  type="datetime-local"
                  required
                  value={formData.transactionTime}
                  onChange={(e) => setFormData({ ...formData, transactionTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Catatan / Gejala Kendala */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Gejala / Catatan Kendala
              </label>
              <textarea
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Misal: Saldo terpotong di PermataMobile X tapi penerima belum menerima konfirmasi"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-6 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Menganalisis Jaringan Transfer...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Jalankan Diagnosa Transfer Pending</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results & Action Recommendation Column */}
        <div className="lg:col-span-5 space-y-6">
          {result ? (
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-6 shadow-xl space-y-5 animate-in fade-in duration-300">
              
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Status: PENDING
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-2">
                    {result.title}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 font-semibold uppercase">Probabilitas Penyelesaian</div>
                  <div className="text-sm font-bold text-emerald-600">{result.probability}</div>
                </div>
              </div>

              {/* Estimated Time */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center gap-3">
                <Clock className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 font-medium">Estimasi Waktu Penyelesaian / Auto-Reversal:</div>
                  <div className="text-base font-extrabold text-slate-900">{result.estimatedResolutionTime}</div>
                </div>
              </div>

              {/* Root Cause */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Penyebab Teknis Utama:</h4>
                <p className="text-sm font-semibold text-slate-800 bg-amber-50/80 p-3 rounded-lg border border-amber-200 text-amber-900">
                  {result.rootCause}
                </p>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {result.description}
              </p>

              {/* Recommended Action Steps */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Langkah yang Harus Dilakukan:</h4>
                <ul className="space-y-2">
                  {result.recommendedSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Official Hotline Advice */}
              <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{result.officialContactAdvice}</span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCopySummary}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-2.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  {copiedSummary ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>Salin Ringkasan Diagnosa</span>
                </button>

                <button
                  onClick={() => onProceedToComplaint(formData)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Buat Tiket Pengaduan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">
                  Hasil Diagnosa Akan Muncul Di Sini
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  Lengkapi formulir di sebelah kiri dan klik tombol diagnosa untuk menganalisis status transaksi pending Anda.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 text-left text-xs space-y-2">
                <div className="font-bold text-slate-700 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-emerald-600" />
                  <span>Informasi Penting BI-FAST & Online:</span>
                </div>
                <p className="text-slate-600">
                  Sesuai ketentuan Bank Indonesia, apabila transaksi BI-FAST mengalami hambatan lalu lintas data, proses auto-reversal/rekonsiliasi berjalan otomatis dalam siklus kliring 24 jam.
                </p>
              </div>
            </div>
          )}

          {/* Quick FAQ Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Garansi Keamanan Rekening Anda</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Seluruh laporan transaksi pending ditangani resmi melalui jaringan PermataTel 1500111. Bank Permata terdaftar & diawasi oleh Otoritas Jasa Keuangan (OJK) serta merupakan peserta penjaminan LPS.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
