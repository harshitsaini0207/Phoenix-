import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { FestProvider } from './context/FestContext';
import { IntroSplash } from './components/IntroSplash';
import { Navbar } from './components/Navbar';
import { MyPassesDrawer } from './components/MyPassesDrawer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EventsPage } from './pages/EventsPage';
import { ItineraryPage } from './pages/ItineraryPage';
import { AmbassadorPage } from './pages/AmbassadorPage';
import { DirectionsPage } from './pages/DirectionsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [passesOpen, setPassesOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#050814] text-slate-100">
      <ScrollToTop />
      <IntroSplash />
      <Navbar onOpenPasses={() => setPassesOpen(true)} />
      <MyPassesDrawer open={passesOpen} onClose={() => setPassesOpen(false)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/itinerary" element={<ItineraryPage />} />
          <Route path="/ambassador" element={<AmbassadorPage />} />
          <Route path="/directions" element={<DirectionsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <FestProvider>
        <AppShell />
      </FestProvider>
    </BrowserRouter>
  );
}

export default App;
