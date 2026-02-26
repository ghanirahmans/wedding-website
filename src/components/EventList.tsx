import { siteConfig } from "@/lib/config";
import { HiOutlineClock, HiOutlineCalendar, HiOutlineMapPin, HiArrowRight } from "react-icons/hi2";

export function EventList() {
  return (
    <section id="jadwal" className="py-20 px-6 bg-primary-100/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <p className="font-sans text-sm tracking-widest uppercase text-primary-600 font-semibold mb-2 md:mb-3">Rangkaian Acara</p>
          <h2 className="text-4xl md:text-5xl font-serif text-primary-900">Jadwal Acara</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {siteConfig.events.map((event, index) => (
            <div 
              key={event.id}
              className={`bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-primary-200 relative overflow-hidden group hover:shadow-md transition-shadow duration-300 ${
                index === siteConfig.events.length - 1 && siteConfig.events.length % 2 !== 0 
                  ? "md:col-span-2 md:w-1/2 md:mx-auto" 
                  : ""
              }`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-primary-50 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-110"></div>
              
              <h3 className="text-xl md:text-2xl font-serif text-primary-800 mb-4 md:mb-6">{event.title}</h3>
              
              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary-50 rounded-lg text-primary-600 mt-1">
                    <HiOutlineCalendar className="text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Tanggal</p>
                    <p className="font-medium text-slate-800">{event.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary-50 rounded-lg text-primary-600 mt-1">
                    <HiOutlineClock className="text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Waktu</p>
                    <p className="font-medium text-slate-800">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary-50 rounded-lg text-primary-600 mt-1">
                    <HiOutlineMapPin className="text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Tempat</p>
                    <p className="font-medium text-slate-800">{event.venueName}</p>
                  </div>
                </div>
              </div>

              <a 
                href="#lokasi"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-700 hover:text-primary-600 transition-colors group-hover:underline underline-offset-4"
              >
                <span>Lihat Detail Lokasi</span>
                <HiArrowRight />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
