"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";
import { HiCheckCircle, HiExclamationCircle } from "react-icons/hi2";

export function RSVPForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const { mode, appsScriptUrl, googleFormEmbedUrl, maxGuests } = siteConfig.rsvp;

  if (mode === "googleForm") {
    return (
      <section id="rsvp" className="py-20 px-6 bg-primary-50">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-sans text-sm tracking-widest uppercase text-primary-600 font-semibold mb-3">Kehadiran</p>
          <h2 className="text-4xl md:text-5xl font-serif text-primary-900 mb-12">Konfirmasi RSVP</h2>
          <div className="w-full aspect-auto h-[800px] md:h-[600px] rounded-3xl overflow-hidden shadow-sm border border-primary-200">
            <iframe src={googleFormEmbedUrl} className="w-full h-full" frameBorder="0" marginHeight={0} marginWidth={0}>
              Memuat form...
            </iframe>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = {
      nama: formData.get("nama"),
      kehadiran: formData.get("kehadiran"),
      jumlah: formData.get("jumlah"),
      ucapan: formData.get("ucapan"),
      timestamp: new Date().toISOString()
    };

    try {
      const response = await fetch(appsScriptUrl, {
        method: "POST",
        mode: "no-cors", // Required for simple Google Apps Script setups without complex CORS
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Since mode is no-cors, we can't reliably read the JSON response ({success: true})
      // We will assume it's successful if the fetch didn't throw a network error.
      setStatus("success");
    } catch (error) {
      console.error("Error submitting RSVP:", error);
      setStatus("error");
    }
  };

  return (
    <section id="rsvp" className="py-20 px-6 bg-primary-100/50">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-sans text-sm tracking-widest uppercase text-primary-600 font-semibold mb-3">Kehadiran</p>
          <h2 className="text-4xl md:text-5xl font-serif text-primary-900 mb-4">Konfirmasi RSVP</h2>
          <p className="text-slate-600">Terima kasih atas konfirmasi kehadiran Anda.</p>
        </div>

        <div className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-primary-200">
          {status === "success" ? (
            <div className="text-center py-8">
              <HiCheckCircle className="text-6xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-2xl font-serif text-primary-800 mb-2">Terima Kasih!</h3>
              <p className="text-slate-600 mb-8">Konfirmasi kehadiran Anda telah kami terima. Kami menantikan kehadiran Anda di acara pernikahan kami.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#lokasi" className="px-6 py-3 bg-primary-700 hover:bg-primary-600 text-white rounded-full transition-colors">Buka Lokasi</a>
                <button onClick={() => window.scrollTo(0,0)} className="px-6 py-3 bg-primary-50 text-primary-700 hover:bg-primary-100 rounded-full transition-colors">Kembali ke Atas</button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nama" className="block text-sm font-medium text-slate-700 mb-2">Nama Lengkap <span className="text-red-500">*</span></label>
                <input required type="text" id="nama" name="nama" className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-colors" placeholder="Cth: Budi Santoso" />
              </div>

              <div>
                <label htmlFor="kehadiran" className="block text-sm font-medium text-slate-700 mb-2">Konfirmasi Kehadiran <span className="text-red-500">*</span></label>
                <select required id="kehadiran" name="kehadiran" className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-colors bg-white">
                  <option value="">Pilih Kehadiran</option>
                  <option value="Hadir">Ya, Saya akan hadir</option>
                  <option value="Tidak Hadir">Maaf, Saya tidak bisa hadir</option>
                </select>
              </div>

              <div>
                <label htmlFor="jumlah" className="block text-sm font-medium text-slate-700 mb-2">Jumlah Tamu <span className="text-red-500">*</span></label>
                <input required type="number" id="jumlah" name="jumlah" min="1" max={maxGuests} defaultValue="1" className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-colors" />
                <p className="text-xs text-slate-500 mt-2">Maksimal {maxGuests} orang.</p>
              </div>

              <div>
                <label htmlFor="ucapan" className="block text-sm font-medium text-slate-700 mb-2">Pesan / Doa <span className="text-slate-400 font-normal">(Opsional)</span></label>
                <textarea id="ucapan" name="ucapan" rows={4} className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-colors resize-none" placeholder="Tuliskan pesan atau doa untuk kedua mempelai..."></textarea>
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-xl text-sm">
                  <HiExclamationCircle className="text-lg shrink-0" />
                  <p>Terjadi kesalahan saat mengirim form. Silakan coba lagi.</p>
                </div>
              )}

              <button 
                type="submit" 
                disabled={status === "loading"}
                className="w-full py-4 text-white bg-primary-700 hover:bg-primary-600 rounded-xl font-medium transition-colors shadow-md disabled:bg-primary-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 inline-flex"
              >
                {status === "loading" && (
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                <span>{status === "loading" ? "Mengirim..." : "Kirim Konfirmasi RSVP"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
