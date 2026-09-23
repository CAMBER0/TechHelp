import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

type IconName = 'home' | 'book' | 'practice' | 'settings' | 'play' | 'bolt';

const icons: Record<IconName, JSX.Element> = {
  home: <><path d="m3 9 9-6 9 6" /><path d="M5 8v12h14V8" /><path d="M9 20v-6h6v6" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M4 5.5v16" /><path d="M8 7h8" /></>,
  practice: <><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="8" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 1.7-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.55V20h-2.4v-.21a1.7 1.7 0 0 0-1.03-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-1.7-1.7.06-.06A1.7 1.7 0 0 0 8.4 15a1.7 1.7 0 0 0-1.55-1.03H6v-2.4h.21A1.7 1.7 0 0 0 7.76 10a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.7-1.7.06.06A1.7 1.7 0 0 0 11 6.76a1.7 1.7 0 0 0 1.03-1.55V5h2.4v.21A1.7 1.7 0 0 0 15.46 6.76a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.7 1.7-.06.06A1.7 1.7 0 0 0 18.7 10a1.7 1.7 0 0 0 1.55 1.03h.21v2.4h-.21A1.7 1.7 0 0 0 19.4 15z" /></>,
  play: <path d="m8 5 11 7-11 7z" />,
  bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7z" />,
};

function Icon({ name }: { name: IconName }) { return <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24">{icons[name]}</svg></span>; }

function App() {
  const [active, setActive] = useState('Home');
  const navItems: [string, IconName][] = [['Home', 'home'], ['Lessons', 'book'], ['Practice', 'practice'], ['Settings', 'settings']];

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark" /><div className="brand-name">tech<span>help</span></div></div>
      <div className="nav-label eyebrow">Workspace</div>
      <nav className="nav-list" aria-label="Main navigation">{navItems.map(([label, icon]) => <button className={`nav-button ${active === label ? 'active' : ''}`} key={label} onClick={() => setActive(label)}><Icon name={icon} /><span>{label}</span></button>)}</nav>
      <div className="sidebar-spacer" />
      <div className="profile"><div className="avatar">CW</div><div><strong>Cormac Waterford</strong><small>Explorer level</small></div></div>
    </aside>
    <main className="main-content">
      <div className="topbar"><div className="status"><span className="status-dot" /> System online</div><div className="date">MON // 22 SEP 2026</div></div>
      <section className="hero"><div className="eyebrow">Welcome back, Cormac</div><h1>Build your confidence in the <em>digital world.</em></h1><p>Small steps. Clear explanations. A smarter way to make technology work for you.</p></section>
      <section aria-labelledby="continue-learning"><div className="section-header"><h2 id="continue-learning">Continue Learning</h2><a href="#lessons">View all</a></div><div className="lesson-grid">
        <article className="lesson-card"><div className="card-top"><span className="module">Module 04 / Everyday tools</span><span className="card-number">01</span></div><h3>Navigate the web with confidence</h3><p>Learn the essentials of searching and browsing safely.</p><div className="progress-line"><span /></div><div className="progress-meta"><span>68% complete</span><span>12 min left</span></div></article>
        <article className="lesson-card"><div className="card-top"><span className="module">Module 05 / Staying secure</span><span className="card-number">02</span></div><h3>Your personal security toolkit</h3><p>Simple habits that keep your accounts protected.</p><div className="progress-line"><span /></div><div className="progress-meta"><span>32% complete</span><span>18 min left</span></div></article>
      </div></section>
      <section id="lessons"><div className="section-header"><h2>Jump back in</h2></div><div className="quick-actions"><button className="action-button"><span className="action-icon"><Icon name="play" /></span><span><strong>Lessons</strong><span>Follow your learning path</span></span></button><button className="action-button"><span className="action-icon"><Icon name="bolt" /></span><span><strong>Practice</strong><span>Put your skills to work</span></span></button></div></section>
    </main>
  </div>;
}

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(<App />);
}