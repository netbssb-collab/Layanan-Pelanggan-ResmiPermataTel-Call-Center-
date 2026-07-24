import React, { useState } from 'react';
import { BookOpen, Clock, ShieldCheck, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, Zap } from 'lucide-react';

export const TransferGuide: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);

  const guides = [
    {
      title: "1. Mengapa Transfer BI-FAST Bisa Pending?",
      content: `BI-FAST adalah infrastruktur pembayaran ritel nasional yang dikembangkan oleh Bank Indonesia. Meskipun umumnya real-time 24/7, status pending dapat terjadi apabila:
• Terjadi Lonjakan Jaringan / Antrean Data (Peak Traffic Hours) di sistem Switching Bank Indonesia.
• Bank Tujuan sedang melakukan Pemeliharaan Sistem Rutin (System Maintenance Cut-off).
• Terdapat ketidakcocokan data nama pemilik rekening dengan nomor rekening tujuan.

Dalam kasus ini, dana yang terpotong TIDAK HILANG. Sistem BI-FAST secara otomatis menjalankan siklus rekonsiliasi. Dalam kurun waktu 15 menit hingga 1x24 jam kerja, dana akan berhasil diteruskan ke penerima atau otomatis dikembalikan (auto-reversal) ke rekening pengirim.`
    },
    {
      title: "2. Langkah Pertama Saat Saldo Terpotong Tapi Belum Sampai",
      content: `Jika Anda mendapati saldo rekening Permata terpotong namun penerima belum menerima dana:
1. JANGAN Melakukan Transfer Ulang dengan nominal yang sama untuk menghindari ganda debet.
2. Buka PermataMobile X > Riwayat Transaksi / Mutasi Rekening untuk mengambil Nomor Referensi.
3. Minta penerima mengecek Rekening Koran / Mutasi Masuk secara berkala.
4. Gunakan fitur 'Cek Status & Solusi Transfer Pending' pada portal ini untuk menganalisis status.
5. Jika lewat dari 1x24 jam dana belum sampai atau belum kembali, buat tiket laporan resmi ke PermataTel 1500111.`
    },
    {
      title: "3. Perbedaan BI-FAST, Online Realtime, SKN, dan RTGS",
      content: `• BI-FAST: Biaya Rp 2.500, batas s/d Rp 250 Juta/transaksi, beroperasi 24/7 real-time.
• Realtime Online: Biaya Rp 6.500, batas s/d Rp 50 Juta/transaksi, beroperasi 24/7 real-time.
• SKN / LLG (Sistem Kliring Nasional): Biaya Rp 2.900, diproses dalam beberapa batch jadwal kliring BI pada jam kerja (08.00 - 15.30 WIB).
• RTGS (Real Time Gross Settlement): Untuk nominal besar (di atas Rp 100 Juta), diproses seketika pada jam kerja BI sebelum jam cut-off 15.00 WIB.`
    },
    {
      title: "4. Jadwal Maintenance & Jam Pemeliharaan Rutin Bank",
      content: `Pemeliharaan sistem rutin antarbank biasanya berlangsung di luar jam sibuk:
• Pemeliharaan Harian: Setiap hari pukul 23:00 WIB - 01:00 WIB (Siklus penutupan buku harian).
• Selama jam pemeliharaan, transaksi BI-FAST atau Online Transfer antarbank mungkin mengalami penundaan sementara (pending) dan akan diselesaikan secara otomatis begitu sistem selesai sinkronisasi.`
    },
    {
      title: "5. Prosedur Auto-Reversal & Pengembalian Dana Gagal",
      content: `Auto-reversal adalah prosedur keamanan di mana sistem membatalkan transaksi yang gagal terproses di bank tujuan dan mengembalikan saldo secara otomatis.
• Apabila status transaksi dinyatakan 'FAILED' oleh Switching BI, saldo akan langsung kembali ke rekening Permata Anda.
• Waktu pengembalian standar adalah instan hingga maksimal 1x24 jam kerja.`
    }
  ];

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl text-white border border-emerald-900/40 shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Pusat Edukasi & Ketentuan Bank</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Panduan Lengkap Transfer Bank & Jam Operasional
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Pahami mekanisme kerja jalur transfer perbankan, siklus rekonsiliasi BI-FAST, jadwal kliring, dan prosedur pengembalian dana saldo terpotong.
          </p>
        </div>
      </div>

      {/* Comparison Cards for Transfer Channels */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">BI-FAST</h4>
          <p className="text-xs text-slate-600">Layanan pembayaran ritel Bank Indonesia 24/7 real-time.</p>
          <div className="pt-2 text-xs border-t border-slate-100 space-y-1 font-semibold text-slate-700">
            <div>Biaya: <span className="text-emerald-600">Rp 2.500</span></div>
            <div>Batas: S/d Rp 250 Juta</div>
            <div>Status: 24 Jam Kerja</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">Online Realtime</h4>
          <p className="text-xs text-slate-600">Transfer antarbank langsung via jaringan switching (Artajasa/Prima/Alto).</p>
          <div className="pt-2 text-xs border-t border-slate-100 space-y-1 font-semibold text-slate-700">
            <div>Biaya: <span className="text-blue-600">Rp 6.500</span></div>
            <div>Batas: S/d Rp 50 Juta</div>
            <div>Status: 24 Jam Kerja</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <RefreshCw className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">SKN / LLG</h4>
          <p className="text-xs text-slate-600">Sistem Kliring Nasional BI untuk transfer batch berjadwal.</p>
          <div className="pt-2 text-xs border-t border-slate-100 space-y-1 font-semibold text-slate-700">
            <div>Biaya: <span className="text-purple-600">Rp 2.900</span></div>
            <div>Batas: S/d Rp 1 Miliar</div>
            <div>Status: Jam Kerja BI</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 text-sm">RTGS</h4>
          <p className="text-xs text-slate-600">Real Time Gross Settlement untuk transaksi bernominal besar.</p>
          <div className="pt-2 text-xs border-t border-slate-100 space-y-1 font-semibold text-slate-700">
            <div>Biaya: Standar BI</div>
            <div>Nominal: &gt; Rp 100 Juta</div>
            <div>Cut-off: 15:00 WIB</div>
          </div>
        </div>
      </div>

      {/* Accordion FAQ Guide */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-600" />
          <span>Panduan Jawaban FAQ Transfer Pending</span>
        </h3>

        <div className="space-y-3">
          {guides.map((item, index) => {
            const isOpen = activeAccordion === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveAccordion(isOpen ? null : index)}
                  className="w-full p-4 text-left font-bold text-slate-900 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-sm sm:text-base transition-colors"
                >
                  <span>{item.title}</span>
                  <ArrowRight
                    className={`w-4 h-4 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-90 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-4 bg-white text-xs sm:text-sm text-slate-700 whitespace-pre-wrap leading-relaxed border-t border-slate-200">
                    {item.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Call to action safety note */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-emerald-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="font-bold text-base text-emerald-400">Masih Mengalami Kendala Transfer?</h4>
          <p className="text-xs text-slate-300">Hubungi petugas customer service resmi PermataTel di nomor 1500111 (24 Jam).</p>
        </div>
        <a
          href="tel:1500111"
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-6 rounded-xl text-xs sm:text-sm transition-all shadow-md shrink-0"
        >
          Telepon 1500111 Sekarang
        </a>
      </div>

    </div>
  );
};
