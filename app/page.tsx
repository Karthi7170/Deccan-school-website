import Header from '@/components/Header';
import AdmissionModal from '@/components/AdmissionModal';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import Facilities from '@/components/Facilities';
import CoScholastics from '@/components/CoScholastics';
import Stats from '@/components/Stats';
import VIPFeedback from '@/components/VIPFeedback';
import ClubActivities from '@/components/ClubActivities';
import Events from '@/components/Events';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

export default function Home() {
  return (
    <>
      <FloatingButtons />
      <main className="w-full">
        <Header />
        <AdmissionModal />
        <Hero />
        <Gallery />
        <Facilities />
        <CoScholastics />
        <Stats />
        <VIPFeedback />
        <ClubActivities />
        <Events />
        <Footer />
      </main>
    </>
  );
}
