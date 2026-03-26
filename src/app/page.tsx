
import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import SpecialtiesSection from '@/components/sections/specialties';
import ExperienceSection from '@/components/sections/experience';
import LocationsSection from '@/components/sections/locations';
import ContactSection from '@/components/sections/contact';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection />
        <ExperienceSection />
        <LocationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
