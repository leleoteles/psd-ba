import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import HighlightsSection from './components/HighlightsSection';
import LeadersSection from './components/LeadersSection';
import ParliamentariansSection from './components/ParliamentariansSection';
import LatestNewsSection from './components/LatestNewsSection';
import LeadershipBanner from './components/LeadershipBanner';
import PSDMulherBanner from './components/PSDMulherBanner';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main style={{ minHeight: '200vh', paddingTop: 'var(--nav-height)' }}>
        <Hero />
        <StatsSection />
        <HighlightsSection />
        <LeadersSection />
        <ParliamentariansSection />
        <LatestNewsSection />
        <LeadershipBanner />
        <PSDMulherBanner />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
