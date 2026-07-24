import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client on server side
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }

  // --- API ROUTES ---

  // 1. Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", bank: "Bank Permata Assistance Portal" });
  });

  // 2. Chat with PermataCare AI Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: "Pesan tidak boleh kosong" });
        return;
      }

      if (!ai) {
        // Fallback response if GEMINI_API_KEY is not configured yet
        res.json({
          reply: "Terima kasih telah menghubungi PermataCare. Untuk mengatasi transfer pending sementara:\n\n1. **Cek Mutasi Rekening**: Buka PermataMobile X untuk memastikan apakah transaksi berstatus 'Pending' atau 'Debited'.\n2. **Tunggu Siklus Reversal**: Jika menggunakan BI-FAST atau Online Transfer saat pemeliharaan sistem, dana biasanya akan masuk ke rekening tujuan atau otomatis kembali (auto-reversal) dalam 1x24 jam kerja.\n3. **Hubungi PermataTel Resmi**: Telepon Call Center resmi di **1500111** (Bukan nomor HP/WhatsApp tidak resmi).\n\n*Catatan: API Key Gemini belum terkonfigurasi pada server.*"
        });
        return;
      }

      const systemInstruction = `Anda adalah PermataCare AI Assistant, asisten virtual resmi untuk penanganan kendala transaksi dan transfer Bank Permata.
      Tugas utama Anda:
      1. Membantu nasabah memahami dan menyelesaikan kendala transfer pending sementara, saldo terpotong tapi belum masuk, kendala BI-FAST, Online Transfer, SKN, dan RTGS.
      2. Edukasi keamanan: Call Center Resmi PermataTel adalah 1500111 (Nasabah Reguler) dan 1500112 (Nasabah Priority). Email resmi: care@permatabank.co.id.
      3. PERINGATAN PHISHING & PENIPUAN: Jika nasabah menanyakan nomor HP/Seluler (misalnya 0831-505 37117, 0812-xxxx, dll), SELALU ingatkan bahwa Bank Permata TIDAK PERNAH memiliki Call Center nomor HP seluler. Nomor 08xx yang mengatasnamakan PermataTel adalah PALSU / PHISHING.
      4. Minta nasabah TIDAK PERNAH memberikan PIN, Password, Kode OTP, atau Kode CVV kepada siapa pun.
      5. Jelaskan estimasi waktu penyelesaian (misalnya 1x24 jam untuk pemulihan saldo otomatis jika terjadi kegagalan jaringan antarbank).
      6. Sampaikan jawaban secara sopan, empati, terstruktur dengan bullet point, dan mudah dipahami.`;

      // Build contents with optional chat context
      let promptText = message;
      if (history && Array.isArray(history) && history.length > 0) {
        const recentContext = history.slice(-4).map((h: { sender: string; text: string }) => `${h.sender === 'user' ? 'Nasabah' : 'PermataCare'}: ${h.text}`).join('\n');
        promptText = `Riwayat Percakapan:\n${recentContext}\n\nPesan Baru Nasabah: ${message}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: promptText,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "Mohon maaf, terjadi kendala saat memproses jawaban. Silakan coba kembali atau hubungi PermataTel di 1500111.";

      res.json({ reply });
    } catch (error: any) {
      console.error("Gemini Chat Error:", error);
      res.status(500).json({
        error: "Gagal menghubungkan ke layanan AI PermataCare.",
        fallbackReply: "Sistem PermataCare sedang mengalami pembaruan. Untuk bantuan transfer pending sementara, silakan periksa status mutasi di PermataMobile X atau hubungi Call Center PermataTel di 1500111."
      });
    }
  });

  // 3. Contact Verification Endpoint
  app.post("/api/verify-contact", (req, res) => {
    const { contact } = req.body;
    if (!contact) {
      res.status(400).json({ error: "Kontak wajib diisi" });
      return;
    }

    const cleanContact = String(contact).trim().toLowerCase().replace(/[\s\-]/g, '');

    // Official contacts list
    if (
      cleanContact === '1500111' ||
      cleanContact === '1500112' ||
      cleanContact === '+62211500111' ||
      cleanContact === '+622129850611' ||
      cleanContact.includes('care@permatabank.co.id') ||
      cleanContact.includes('permatabank.com') ||
      cleanContact.includes('permatamobile')
    ) {
      res.json({
        query: contact,
        isOfficial: true,
        statusLabel: "VERIFIKASI RESMI BANK PERMATA",
        details: "Ini adalah kontak resmi Bank Permata / PermataTel. Aman untuk dihubungi.",
        officialAlternative: "PermataTel 1500111 (24 Jam)"
      });
      return;
    }

    // Check for cellular phone numbers starting with 08 or +628
    if (/^(08|\+?628)/.test(cleanContact)) {
      res.json({
        query: contact,
        isOfficial: false,
        statusLabel: "PERINGATAN: SANGAT BERBAHAYA / UNSAFE",
        details: `Nomor '${contact}' adalah nomor telepon seluler pribadi (08xx). Bank Permata TIDAK PERNAH menggunakan nomor Handphone biasa untuk layanan pelanggan Call Center/PermataTel.`,
        warningMessage: "Waspada modus penipuan yang mengatasnamakan Bantuan PermataTel melalui nomor HP biasa atau WhatsApp pribadi. Jangan pernah berikan Kode OTP, PIN, Passcode, atau Password Anda!",
        officialAlternative: "Gunakan Call Center Resmi PermataTel di 1500111 atau 1500112."
      });
      return;
    }

    // Default warning for unrecognized numbers/links
    res.json({
      query: contact,
      isOfficial: false,
      statusLabel: "TIDAK TERVERIFIKASI",
      details: `Kontak '${contact}' tidak terdaftar dalam basis data saluran resmi Bank Permata.`,
      warningMessage: "Harap berhati-hati. Pastikan Anda hanya bertransaksi dan berkonsultasi melalui aplikasi PermataMobile X atau PermataTel 1500111.",
      officialAlternative: "PermataTel Call Center: 1500111"
    });
  });

  // 4. Diagnostic calculation simulation endpoint
  app.post("/api/diagnose-transfer", (req, res) => {
    const { channel, amount, destinationBank, transactionTime } = req.body;

    let probability: 'Sangat Tinggi' | 'Sedang' | 'Rendah' = 'Sangat Tinggi';
    let resolution = "1x24 Jam Kerja";
    let cause = "Proses rekonsiliasi antarbank (Switching System Clearing Window).";
    let description = "Transaksi Anda telah tercatat di jaringan pemprosesan. Apabila dana terpotong di rekening Permata namun belum diterima di rekening tujuan, sistem BI-FAST / Switching akan melakukan rekonsiliasi otomatis.";
    let steps = [
      "Simpan bukti transfer / No. Referensi dari PermataMobile X atau SMS Notifikasi.",
      "Minta penerima memeriksa mutasi rekening secara berkala (minimal 1 jam sekali).",
      "Jangan melakukan transfer ulang dengan nominal yang sama agar tidak terjadi pengulangan debet.",
      "Jika dalam 1x24 jam dana belum sampai atau belum kembali (auto-reversal), buat laporan pengaduan resmi via aplikasi ini atau Call Center 1500111."
    ];

    if (channel === 'BI-FAST') {
      cause = "Sistem BI-FAST mengalami antrean lalu lintas transaksi antarbank atau pemeliharaan jaringan bank tujuan.";
      resolution = "Otomatis terselesaikan dalam 15 menit - max 24 jam.";
    } else if (channel === 'SKN / LLG') {
      cause = "Transfer SKN (Lalu Lintas Giro) diproses sesuai jadwal kliring Bank Indonesia (bukan real-time).";
      resolution = "Diterima pada jam kliring berikutnya (Sesuai jam kerja BI).";
    } else if (channel === 'RTGS') {
      cause = "RTGS diproses secara individual untuk nominal besar. Memerlukan konfirmasi kliring Bank Indonesia.";
      resolution = "3 - 4 Jam (Sebelum jam cut-off RTGS 15:00 WIB).";
    }

    res.json({
      status: 'PENDING',
      title: `Analisis Kendala Transfer via ${channel || 'BI-FAST'}`,
      probability,
      estimatedResolutionTime: resolution,
      rootCause: cause,
      description,
      recommendedSteps: steps,
      officialContactAdvice: "Layanan Bantuan Resmi: Telepon PermataTel 1500111 atau kirim email ke care@permatabank.co.id."
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Bank Permata Care Portal running on http://localhost:${PORT}`);
  });
}

startServer();
