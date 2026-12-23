import { ShadesProvider } from './shades';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Skills } from './components/Skills';
import { Journey } from './components/Journey';
import { Notes } from './components/Notes';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <ShadesProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="site">
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Work />
          <Skills />
          <Journey />
          <Notes />
        </main>
        <Contact />
      </div>
    </ShadesProvider>
  );
}
