import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Philosophy from './components/Philosophy';
import ExperiencesBanner from './components/ExperiencesBanner';
import Divider from './components/Divider';
import Experiences from './components/Experiences';
import Method from './components/Method';
import Editorial from './components/Editorial';
import Signature from './components/Signature';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-noir">
      <Navigation />
      <Hero />
      <Marquee />
      <Philosophy />
      <ExperiencesBanner />
      <Divider text="Esperienze" />
      <Experiences />
      <Divider />
      <Method />
      <Editorial />
      <Divider text="L'Atelier" />
      <Signature />
      <Contact />
      <Footer />
    </div>
  );
}
