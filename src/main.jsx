import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { GitHubActivity } from './components/GitHubActivity';
import { Experience } from './components/Experience';
import { About, Certificates, Skills } from './components/Content';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CursorGlow } from './components/CursorGlow';
import { SiteGrid } from './components/SiteGrid';
import { ScrollReveal } from './components/ScrollReveal';
import { CardSpotlight } from './components/CardSpotlight';
import './styles.css';

function App() {
  return (
    <>
      <SiteGrid />
      <CursorGlow />
      <ScrollReveal />
      <CardSpotlight />
      <Navigation />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <GitHubActivity />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
