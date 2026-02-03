import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MonitorLegal from './components/MonitorLegal';
import Biografia from './components/Biografia';
import Timeline from './components/Timeline';
import Footer from './components/Footer';

function App() {
  const handleNavigate = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onNavigate={handleNavigate} />
      <Hero />
      <MonitorLegal />
      <Biografia />
      <Timeline />
      <Footer />
    </div>
  );
}

export default App;
