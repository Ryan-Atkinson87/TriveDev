import './App.css';
import { Mark } from './components/Mark';
import { ThemeToggle } from './components/ThemeToggle';
import { LinkGroupSection } from './components/LinkGroupSection';
import { LinkCard } from './components/LinkCard';
import { LINK_GROUPS, ELSEWHERE_LINKS } from './data/links';

function App() {
  const year = new Date().getFullYear();

  return (
    <div className="page">
      <header className="topbar wrap">
        <div className="brand">
          <Mark size={32} />
          <div className="lockup">
            <span className="lockup-trive">TRIVE</span>
            <span className="lockup-dev">DEV</span>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main>
        <section className="hero wrap">
          <p className="eyebrow">trivedev.uk</p>
          <h1 className="h1">Apps and tools, built end to end.</h1>
          <p className="lede">
            The home for everything under the Trive Dev name — live projects, work in progress, and the
            brands built on top of it.
          </p>
        </section>

        <div className="wrap">
          {LINK_GROUPS.map((group, index) => (
            <LinkGroupSection key={group.slug} group={group} index={index} />
          ))}

          <section className="link-group">
            <div className="seclabel">
              <span className="num">{String(LINK_GROUPS.length + 1).padStart(2, '0')}</span>
              <span>Elsewhere</span>
            </div>
            <p className="link-group-desc">Profiles and code, off the Trive domains.</p>
            <div className="cards-grid">
              {ELSEWHERE_LINKS.map((link) => (
                <LinkCard key={link.slug} link={link} />
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="footer wrap">
        <div className="footer-brand">
          <Mark size={20} />
          <span className="mono">Trive Dev</span>
        </div>
        <p className="small">© {year} Ryan Atkinson</p>
      </footer>
    </div>
  );
}

export default App;
