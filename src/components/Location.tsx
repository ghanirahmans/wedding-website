import { siteConfig } from "@/lib/config";
import { HiMapPin, HiInformationCircle } from "react-icons/hi2";

export function Location() {
  return (
    <section id="lokasi" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-sans text-sm tracking-widest uppercase text-primary-600 font-semibold mb-3">Tempat Pelaksanaan</p>
          <h2 className="text-4xl md:text-5xl font-serif text-primary-900">Lokasi Acara</h2>
        </div>

        <div className="space-y-12 shrink-0">
          {siteConfig.events.map((event) => (
            <div 
              key={`${event.id}-location`}
              className="bg-primary-50/50 rounded-3xl p-6 md:p-12 border border-primary-100 flex flex-col md:flex-row gap-6 md:gap-8 items-center"
            >
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-serif text-primary-800 mb-2">{event.title}</h3>
                <p className="text-lg font-medium text-slate-800 mb-1">{event.venueName}</p>
                <p className="text-slate-600 mb-6 leading-relaxed text-balance">
                  {event.address}
                </p>
                
                {event.notes && (
                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-primary-100 mb-6 inline-flex md:flex text-left mx-auto md:mx-0">
                    <HiInformationCircle className="text-primary-500 text-xl shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-600">{event.notes}</p>
                  </div>
                )}

                <div className="flex justify-center md:justify-start">
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-700 hover:bg-primary-600 text-white font-medium rounded-full transition-colors shadow-md hover:shadow-primary-700/30 w-full md:w-auto"
                  >
                    <HiMapPin className="text-lg shrink-0" />
                    <span>Buka Google Maps</span>
                  </a>
                </div>
              </div>

              <div className="flex-1 w-full h-64 md:h-auto min-h-[250px] md:min-h-[350px] rounded-2xl overflow-hidden border border-primary-200 shadow-sm relative">
                <iframe 
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(event.venueName + " " + event.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, position: "absolute", top: 0, left: 0 }}
                  allowFullScreen
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Peta Lokasi ${event.title}`}
                ></iframe>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
