import React, { useState, useEffect } from 'react';
import { PendingTransferData, ComplaintTicket } from '../types';
import { FileText, Send, CheckCircle2, Clock, Copy, Download, Trash2, ShieldCheck, Mail, Phone, Check } from 'lucide-react';

interface ComplaintFormProps {
  initialData?: PendingTransferData | null;
}

export const ComplaintForm: React.FC<ComplaintFormProps> = ({ initialData }) => {
  const [formData, setFormData] = useState<PendingTransferData>({
    referenceNo: initialData?.referenceNo || 'PRM' + Date.now().toString().slice(-8),
    senderAccount: initialData?.senderAccount || '',
    senderName: initialData?.senderName || '',
    destinationBank: initialData?.destinationBank || 'BCA (Bank Central Asia)',
    recipientAccount: initialData?.recipientAccount || '',
    recipientName: initialData?.recipientName || '',
    amount: initialData?.amount || 500000,
    channel: initialData?.channel || 'BI-FAST',
    transactionTime: initialData?.transactionTime || new Date().toISOString().slice(0, 16),
    notes: initialData?.notes || 'Transfer berstatus pending / saldo sudah terpotong tapi penerima belum terima.'
  });

  const [tickets, setTickets] = useState<ComplaintTicket[]>([]);
  const [submittedTicket, setSubmittedTicket] = useState<ComplaintTicket | null>(null);
  const [copiedEmailText, setCopiedEmailText] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  // Load existing saved tickets from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('permatacare_tickets');
      if (saved) {
        setTickets(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading tickets:', e);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newTicket: ComplaintTicket = {
      ...formData,
      ticketId: 'PRM-TIKET-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toLocaleString('id-ID'),
      status: 'TERKIRIM',
      responseEstimate: '1x24 Jam Kerja'
    };

    const updatedList = [newTicket, ...tickets];
    setTickets(updatedList);
    setSubmittedTicket(newTicket);

    try {
      localStorage.setItem('permatacare_tickets', JSON.stringify(updatedList));
    } catch (e) {
      console.error('Error saving tickets:', e);
    }
  };

  const handleDeleteTicket = (id: string) => {
    const filtered = tickets.filter(t => t.ticketId !== id);
    setTickets(filtered);
    if (submittedTicket?.ticketId === id) setSubmittedTicket(null);
    localStorage.setItem('permatacare_tickets', JSON.stringify(filtered));
  };

  const handleCopyEmailDraft = () => {
    if (!submittedTicket) return;
    const text = `Kepada Yth.
Customer Care Bank Permata (care@permatabank.co.id)

Subjek: Laporan Pengaduan Transfer Pending - No. Tiket ${submittedTicket.ticketId}

Dengan hormat,
Saya mengajukan laporan kendala transaksi transfer pending dengan rincian berikut:

ID Tiket Laporan: ${submittedTicket.ticketId}
Nomor Referensi Transaksi: ${submittedTicket.referenceNo}
Jalur Transfer: ${submittedTicket.channel}

Data Pengirim:
- Nama Rekening: ${submittedTicket.senderName}
- Nomor Rekening Permata: ${submittedTicket.senderAccount}

Data Penerima:
- Bank Tujuan: ${submittedTicket.destinationBank}
- Nama Penerima: ${submittedTicket.recipientName}
- Nomor Rekening Penerima: ${submittedTicket.recipientAccount}

Rincian Transaksi:
- Nominal: Rp ${submittedTicket.amount.toLocaleString('id-ID')}
- Tanggal & Waktu Transaksi: ${submittedTicket.transactionTime}
- Catatan Kendala: ${submittedTicket.notes}

Mohon dapat dibantu pengecekan dan tindak lanjut status dana tersebut.
Terima kasih.

Hormat saya,
${submittedTicket.senderName}`;

    navigator.clipboard.writeText(text);
    setCopiedEmailText(true);
    setTimeout(() => setCopiedEmailText(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl text-white border border-emerald-900/40 shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Pusat Pengaduan Layanan PermataTel</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Form Laporan Resmi Kendala Transfer Pending
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Buat nomor tiket pengaduan resmi untuk dicatat dalam sistem pendataan customer service Bank Permata. Tiket laporan ini dapat langsung dilampirkan saat menghubungi Call Center 1500111 atau email care@permatabank.co.id.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Box */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              <span>Isi Form Laporan Pengaduan</span>
            </h3>
            <span className="text-xs text-emerald-700 bg-emerald-50 font-semibold px-2.5 py-1 rounded-md border border-emerald-200">
              100% Gratis & Terverifikasi
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nomor Referensi Transaksi
                </label>
                <input
                  type="text"
                  required
                  value={formData.referenceNo}
                  onChange={(e) => setFormData({ ...formData, referenceNo: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 font-mono"
                  placeholder="Contoh: PRM12345678"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Jalur Transfer
                </label>
                <select
                  value={formData.channel}
                  onChange={(e) => setFormData({ ...formData, channel: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="BI-FAST">BI-FAST</option>
                  <option value="Online (Realtime)">Online (Realtime)</option>
                  <option value="SKN / LLG">SKN / LLG</option>
                  <option value="RTGS">RTGS</option>
                  <option value="PermataMobile X">PermataMobile X</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nama Pengirim (Pemilik Rekening)
                </label>
                <input
                  type="text"
                  required
                  value={formData.senderName}
                  onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  placeholder="Nama Lengkap"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Nomor Rekening Permata Pengirim
                </label>
                <input
                  type="text"
                  required
                  value={formData.senderAccount}
                  onChange={(e) => setFormData({ ...formData, senderAccount: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 font-mono"
                  placeholder="10 digit nomor rekening"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Bank Tujuan & Nama Penerima
                </label>
                <input
                  type="text"
                  required
                  value={formData.destinationBank}
                  onChange={(e) => setFormData({ ...formData, destinationBank: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 mb-2"
                  placeholder="Bank Tujuan (misal BCA)"
                />
                <input
                  type="text"
                  required
                  value={formData.recipientName}
                  onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                  placeholder="Nama Penerima"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  No. Rekening Penerima & Nominal
                </label>
                <input
                  type="text"
                  required
                  value={formData.recipientAccount}
                  onChange={(e) => setFormData({ ...formData, recipientAccount: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 font-mono mb-2"
                  placeholder="Nomor Rekening Penerima"
                />
                <input
                  type="number"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 font-bold"
                  placeholder="Nominal (Rp)"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Deskripsi Kendala Transaksi
              </label>
              <textarea
                rows={3}
                required
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="Jelaskan detail waktu kejadian dan status saldo..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-6 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span>Terbitkan Tiket Pengaduan Resmi</span>
            </button>
          </form>
        </div>

        {/* Generated Ticket & List Column */}
        <div className="lg:col-span-5 space-y-6">
          
          {submittedTicket && (
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-6 shadow-xl space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  <div>
                    <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">Tiket Berhasil Diterbitkan</span>
                    <h4 className="text-lg font-black text-slate-900 font-mono">{submittedTicket.ticketId}</h4>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-bold">
                  Terdaftar
                </span>
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Pengirim:</span>
                  <span className="font-bold">{submittedTicket.senderName} ({submittedTicket.senderAccount})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Tujuan:</span>
                  <span className="font-bold">{submittedTicket.destinationBank} ({submittedTicket.recipientName})</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Nominal:</span>
                  <span className="font-extrabold text-emerald-700">Rp {submittedTicket.amount.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">No. Referensi:</span>
                  <span className="font-mono font-bold">{submittedTicket.referenceNo}</span>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                <div className="font-bold text-slate-800 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Estimasi Respon Layanan:</span>
                </div>
                <p className="text-slate-600">
                  Maksimal 1x24 jam kerja. Anda dapat menyalin draft laporan resmi di bawah ini untuk dikirimkan ke email care@permatabank.co.id.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={handleCopyEmailDraft}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow transition-colors"
                >
                  {copiedEmailText ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4 text-emerald-400" />}
                  <span>Salin Draft Email care@permatabank.co.id</span>
                </button>
              </div>
            </div>
          )}

          {/* List of Saved Local Tickets */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h4 className="font-bold text-slate-900 text-sm flex items-center justify-between">
              <span>Riwayat Tiket Pengaduan Anda ({tickets.length})</span>
              <span className="text-xs text-slate-400 font-normal">Tersimpan di Browser</span>
            </h4>

            {tickets.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                Belum ada tiket pengaduan yang diterbitkan.
              </p>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {tickets.map((ticket) => (
                  <div key={ticket.ticketId} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/80 transition-colors text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-emerald-700">{ticket.ticketId}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
                          {ticket.status}
                        </span>
                        <button
                          onClick={() => handleDeleteTicket(ticket.ticketId)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                          title="Hapus Tiket"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="text-slate-700">
                      <div>Transfer <strong>Rp {ticket.amount.toLocaleString('id-ID')}</strong> ({ticket.channel})</div>
                      <div className="text-[11px] text-slate-500">{ticket.destinationBank} - {ticket.recipientName}</div>
                    </div>

                    <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-200">
                      <span>Dibuat: {ticket.createdAt}</span>
                      <span className="font-mono">Ref: {ticket.referenceNo}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hotline Quick Reminder */}
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-xs space-y-2">
            <div className="font-bold text-emerald-950 flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Butuh Penanganan Darurat Langsung?</span>
            </div>
            <p className="text-emerald-900 leading-relaxed">
              Hubungi <strong>PermataTel 1500111</strong> dan sebutkan Nomor Tiket Pengaduan atau Nomor Referensi Transaksi Anda untuk diproses oleh petugas operasional.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
