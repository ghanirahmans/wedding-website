import { MusicProvider } from "@/components/MusicProvider";
import { CoverOverlay } from "@/components/CoverOverlay";
import { MusicController } from "@/components/MusicController";
import { Hero } from "@/components/Hero";
import { EventList } from "@/components/EventList";
import { Location } from "@/components/Location";
import { RSVPForm } from "@/components/RSVPForm";
import { InfoFAQ } from "@/components/InfoFAQ";
import { Gift } from "@/components/Gift";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <MusicProvider>
      <CoverOverlay />
      <main className="min-h-screen bg-primary-50 relative">
        <Hero />
        <EventList />
        <Location />
        <RSVPForm />
        <InfoFAQ />
        <Gift />
        <Footer />
        <MusicController />
      </main>
    </MusicProvider>
  );
}
