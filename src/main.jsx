import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { GitHubActivity } from './components/GitHubActivity';
import { Experience } from './components/Experience';
import { About, Certificates, Skills } from './components/Content';
import { Contact } from './components/Contact';
import { CursorGlow } from './components/CursorGlow';
import { SiteGrid } from './components/SiteGrid';
import { ScrollReveal } from './components/ScrollReveal';
import './styles.css';

function App() {
  return (
    <>
      <SiteGrid />
      <CursorGlow />
      <ScrollReveal />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <GitHubActivity />
        <Skills />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <footer><p>© 2026 · vinexfg · Feito com React e Vite</p></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
