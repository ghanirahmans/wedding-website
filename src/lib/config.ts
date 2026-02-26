export const siteConfig = {
  // Couple Details
  couple: {
    name: "Fulan & Fulana",
    shortName: "F & F",
    greeting: "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara pernikahan putra-putri kami.",
  },
  
  // Date & Time
  weddingDate: {
    iso: "2026-10-10T08:00:00+07:00",
    displayDate: "Sabtu, 10 Oktober 2026",
    shortDate: "10.10.2026",
  },
  
  // Media Assets
  media: {
    audioUrl: "/audio/I Love You 3000 - Stephanie Poetri (Piano Cover by Riyandi Kusuma) - Riyandi Kusuma.mp3",
    ogImage: "/elvis-bekmanis-WJc87MVcDaA-unsplash.jpg",
    heroImage: "/jeremy-wong-weddings-464ps_nOflw-unsplash.jpg",
  },

  // Events (Acara)
  events: [
    {
      id: "akad",
      title: "Akad Nikah",
      date: "Sabtu, 10 Oktober 2026",
      time: "08:00 WIB - Selesai",
      venueName: "Wisma Arafuru",
      address: "Jl. Alumunium Raya, Tj. Mulia Hilir, Kec. Medan Deli, Kota Medan, Sumatera Utara 20241",
      mapsUrl: "https://maps.app.goo.gl/3hwabAUNzTgwzKzB6",
      notes: "Mohon hadir 15 menit sebelum acara dimulai.",
    },
    {
      id: "resepsi",
      title: "Resepsi Pernikahan",
      date: "Sabtu, 10 Oktober 2026",
      time: "11:00 WIB - 14:00 WIB",
      venueName: "Wisma Arafuru",
      address: "Jl. Alumunium Raya, Tj. Mulia Hilir, Kec. Medan Deli, Kota Medan, Sumatera Utara 20241",
      mapsUrl: "https://maps.app.goo.gl/3hwabAUNzTgwzKzB6",
      notes: "Tersedia area parkir luas di belakang gedung.",
    }
  ],

  // RSVP Configuration
  rsvp: {
    // Mode can be 'appsScript' or 'googleForm'
    mode: "appsScript" as "appsScript" | "googleForm",
    // Provide your deployed Google Apps Script Web App URL here
    appsScriptUrl: "https://script.google.com/macros/s/AKfycbxyFHTEJOB9APBknMSNRF8xbo7eTo9RXUPmmJoVGQzyyVHfgyfNstvLwBlIvGobtdbIaw/exec",
    // Embed URL from Google Forms (used only if mode is 'googleForm')
    googleFormEmbedUrl: "https://docs.google.com/forms/d/e/1FAIpQLSc.../viewform?embedded=true",
    maxGuests: 5,
  },

  // Info & FAQ
  info: {
    dressCode: "Batik / Pakaian Formal / Warna Pastel",
    contacts: [
      { name: "Keluarga Pria", phone: "6281234567890" },
      { name: "Keluarga Wanita", phone: "6289876543210" },
    ],
    faqs: [
      {
        question: "Apakah tersedia area parkir?",
        answer: "Ya, tersedia area parkir yang cukup luas di lokasi acara."
      },
      {
        question: "Apakah boleh membawa anak-anak?",
        answer: "Tentu, anak-anak diperbolehkan hadir. Mohon tetap dalam pengawasan orang tua."
      },
      {
        question: "Apakah ada dress code khusus?",
        answer: "Tidak wajib, namun disarankan mengenakan pakaian bernuansa pastel atau batik."
      }
    ]
  },

  // Digital Envelope (Gift)
  gift: {
    enabled: true,
    methods: [
      {
        id: "bca",
        bankName: "BCA",
        accountNumber: "1234567890",
        accountAlias: "Rama Sudirman"
      },
      {
        id: "mandiri",
        bankName: "Mandiri",
        accountNumber: "0987654321",
        accountAlias: "Sinta Maharani"
      },
      {
        id: "address",
        bankName: "Alamat Pengiriman",
        accountNumber: "Jl. Anggrek No. 123, Kel. Sukaherang, Kec. Singaparna",
        accountAlias: "Penerima Kado: Sinta (08123456789)"
      }
    ],
    greeting: "Terima kasih atas doa dan restu yang telah diberikan. Jika Bapak/Ibu/Saudara/i ingin memberikan tanda kasih, dapat mengirimkannya melalui:"
  },

  // Footer Config
  footer: {
    closing: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.",
    familyInfo: "Keluarga Bpk. Sudirman & Ibu Yati | Keluarga Bpk. Hermawan & Ibu Rina"
  }
};
