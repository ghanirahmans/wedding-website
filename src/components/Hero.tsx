import { siteConfig } from "@/lib/config";
import Image from "next/image";
import { HiCalendarDays, HiMapPin, HiEnvelope } from "react-icons/hi2";

export function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-10">
        <Image
          src={siteConfig.media.heroImage}
          alt="Wedding Background"
          fill
          priority
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50/50 block to-primary-50 z-0" />
      
      <div className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
        <div className="mb-6">
          <p className="font-serif italic text-primary-600 mb-2">Pernikahan dari</p>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-primary-800 tracking-tight leading-none mb-4">
            {siteConfig.couple.name}
          </h2>
        </div>
        
        <div className="mb-12 w-full max-w-sm mx-auto border-t border-b border-primary-200 py-4">
          <p className="font-sans text-lg tracking-widest uppercase text-primary-700 font-medium">
            {siteConfig.weddingDate.displayDate}
          </p>
        </div>

        <p className="text-primary-600 text-balance mb-12 max-w-lg leading-relaxed content-center mx-auto">
          {siteConfig.couple.greeting}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <a 
            href="#rsvp" 
            className="flex items-center justify-center gap-2 px-8 py-4 bg-primary-700 hover:bg-primary-600 text-white rounded-full transition-all duration-300 shadow-md hover:shadow-primary-700/30 font-medium"
          >
            <HiEnvelope className="text-xl" />
            <span>RSVP Sekarang</span>
          </a>
          <div className="flex gap-4 justify-center">
            <a 
              href="#jadwal" 
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-white/80 backdrop-blur-sm border border-primary-200 text-primary-800 hover:bg-white rounded-full transition-all duration-300 hover:shadow-sm"
            >
              <HiCalendarDays className="text-lg" />
              <span>Jadwal</span>
            </a>
            <a 
              href="#lokasi" 
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-white/80 backdrop-blur-sm border border-primary-200 text-primary-800 hover:bg-white rounded-full transition-all duration-300 hover:shadow-sm"
            >
              <HiMapPin className="text-lg" />
              <span>Lokasi</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
