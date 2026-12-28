import { useEffect, useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import './Day001.css';

const DAY0 = {
  id: 'tue',
  datetime: 'Day 0 · Env setup · Tue 29 Dec 2026',
  tags: ['~66 Months', '2000 Days', 'Day 0', 'Tue 29 Dec 2026'],
  theme: 'ENVIRONMENT · MACHINE & TOOLS · TUESDAY',
  profileRole: '2000 DAYS · DAY 0 · ENV SETUP',
  progressWidth: '0.05%',
  prev: { href: '/', label: 'Home' },
  next: { href: '/agentic-day-1', label: 'Day 1 · Agentic AI →' },
  hashtags: ['#Day0', '#EnvSetup', '#Tuesday', '#2000Days'],
  summary: (
    <>
      <strong>Tuesday 29 Dec 2026 — Day 0, environment setup.</strong>{' '}
      Install <code>Node.js</code>, <code>Git</code>, and <code>VS Code</code>, open Chrome DevTools,
      and make a clean project folder. No lectures today — get the machine ready so{' '}
      <strong>Day 1 (Wed 30 Dec 2026)</strong> starts with zero friction.
    </>
  ),
  checklistTitle: 'ENV SETUP — DONE TODAY',
  checklist: [
    {
      title: 'Node.js & npm',
      text: 'installed the Node.js LTS runtime and npm package manager — the base for every JS/TS project on the roadmap',
    },
    {
      title: 'Git',
      text: 'installed Git and set my name and email so every commit across 2,000 days is signed to me',
    },
    {
      title: 'VS Code',
      text: 'installed VS Code with Prettier, ESLint, and GitLens — the editor for the whole journey',
    },
    {
      title: 'Chrome + DevTools',
      text: 'set Chrome as the dev browser and opened DevTools (F12) — Console, Elements, Network, and the debugger',
    },
    {
      title: 'Terminal',
      text: 'configured the terminal so node, npm, and git run comfortably from Day 1',
    },
    {
      title: 'Project folder',
      text: 'created a clean ~/dev workspace with one folder per skill — a home for every project',
    },
    {
      title: 'Ready for Day 1',
      text: 'Day 1 (30 Dec 2026) starts the 2,000-day plan. Day 0 — Tue 29 Dec, environment setup — is complete',
    },
  ],
  sections: [
    {
      icon: '🧰',
      title: 'CORE TOOLS',
      columns: 4,
      cards: [
        {
          icon: '🟢',
          title: 'Node.js & npm',
          titleClass: 'card-title-green',
          subtitle: 'JavaScript Runtime',
          description:
            'Node.js runs JavaScript outside the browser and ships with npm. Install the LTS version, then verify both are on your PATH.',
          code: 'node -v   # v22.x (LTS)\nnpm -v    # 10.x',
        },
        {
          icon: '🔧',
          title: 'Git',
          titleClass: 'card-title-amber',
          subtitle: 'Version Control',
          description:
            'Git tracks every change. Set your identity once so every commit across 2,000 days is signed to you.',
          code: 'git --version\ngit config --global user.name "Sumit Rawal"\ngit config --global user.email "you@email.com"',
        },
        {
          icon: '🧩',
          title: 'VS Code',
          titleClass: 'card-title-blue',
          subtitle: 'Editor + Extensions',
          description:
            'Install VS Code and add Prettier (format on save), ESLint, and GitLens. These three make clean code the default.',
          code: '// Recommended extensions\nesbenp.prettier-vscode\ndbaeumer.vscode-eslint\neamodio.gitlens',
        },
        {
          icon: '🌐',
          title: 'Chrome + DevTools',
          titleClass: 'card-title-cyan',
          subtitle: 'Browser & Debugging',
          description:
            'Chrome’s DevTools (F12) is where you inspect the DOM, watch network calls, and debug. You will live in the Console tab.',
          code: '// Open the Console (F12) and try:\nconsole.log("Day 0 — env ready");',
        },
      ],
    },
  ],
};

function TopicCard({ card }) {
  return (
    <article className="day001-card">
      <span className="day001-card-icon" aria-hidden="true">
        {card.icon}
      </span>
      <h3 className={`day001-card-title ${card.titleClass}`}>{card.title}</h3>
      <p className="day001-card-subtitle">{card.subtitle}</p>
      <p className="day001-card-desc">{card.description}</p>
      {card.code && <pre className="day001-card-code">{card.code}</pre>}
      {card.footer && <p className="day001-card-footer">{card.footer}</p>}
      {card.link &&
        (card.link.external ? (
          <a
            href={card.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="day001-card-link"
          >
            {card.link.label}
          </a>
        ) : (
          <Link to={card.link.href} className="day001-card-link">
            {card.link.label}
          </Link>
        ))}
    </article>
  );
}

function CardSection({ icon, title, cards, columns = 3 }) {
  return (
    <section className="day001-section">
      <h2 className="day001-section-title">
        <span aria-hidden="true">{icon}</span> {title}
      </h2>
      <div className={`day001-card-row day001-card-row--${columns}`}>
        {cards.map((card) => (
          <TopicCard key={card.title} card={card} />
        ))}
      </div>
    </section>
  );
}

function SetupDay({ day }) {
  const scaleRef = useRef(null);

  useEffect(() => {
    const wrap = scaleRef.current;
    if (!wrap) return;

    const page = wrap.parentElement;

    const fitToScreen = () => {
      wrap.style.transform = 'none';
      wrap.style.width = '100%';
      if (page) page.style.height = '';

      const pad = 12;
      const scale = Math.min(
        (window.innerHeight - pad) / wrap.scrollHeight,
        (window.innerWidth - pad) / wrap.scrollWidth,
      );

      wrap.style.transform = `scale(${scale})`;
      wrap.style.transformOrigin = 'top center';
      if (page) page.style.height = `${wrap.scrollHeight * scale + pad}px`;
    };

    fitToScreen();
    window.addEventListener('resize', fitToScreen);
    const observer = new ResizeObserver(fitToScreen);
    observer.observe(wrap);

    const avatar = wrap.querySelector('.day001-avatar');
    if (avatar && !avatar.complete) {
      avatar.addEventListener('load', fitToScreen);
    }

    return () => {
      window.removeEventListener('resize', fitToScreen);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="day001-page">
      <div className="day001-scale-wrap" ref={scaleRef}>
        <header className="day001-topbar">
          <Link to="/" className="day001-nav-btn day001-nav-home">
            Home
          </Link>
          <Link to={day.prev.href} className="day001-nav-btn day001-nav-prev">
            {day.prev.label}
          </Link>
          <p className="day001-datetime">{day.datetime}</p>
          <Link to={day.next.href} className="day001-nav-btn day001-nav-next">
            {day.next.label}
          </Link>
        </header>

        <div className="day001-hero">
          <div className="day001-hero-left">
            <div className="day001-tags">
              {day.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="day001-title-block">
              <h1 className="day001-day-num">
                DAY 0 <span aria-hidden="true">🛠️</span>
              </h1>
              <p className="day001-day-theme">{day.theme}</p>
            </div>
          </div>
          <div className="day001-profile">
            <img
              src="/sumit-profile.png"
              alt="Sumit Rawal"
              className="day001-avatar"
              width={48}
              height={48}
            />
            <div>
              <p className="day001-profile-name">Sumit Rawal</p>
              <p className="day001-profile-role">{day.profileRole}</p>
            </div>
          </div>
        </div>

        <div className="day001-progress-wrap">
          <div className="day001-progress-bar" style={{ width: day.progressWidth }} />
        </div>

        <p className="day001-summary">{day.summary}</p>

        <section className="day001-learnt">
          <h2 className="day001-learnt-title">
            <span className="day001-learnt-line" aria-hidden="true" />
            {day.checklistTitle}
          </h2>
          <ul className="day001-learnt-list">
            {day.checklist.map((item) => (
              <li key={item.title}>
                <span className="day001-check" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>{item.title}</strong> — {item.text}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {day.sections.map((section) => (
          <CardSection
            key={section.title}
            icon={section.icon}
            title={section.title}
            cards={section.cards}
            columns={section.columns}
          />
        ))}

        {day.showBadge && (
          <section className="day001-section">
            <h2 className="day001-section-title">
              <span aria-hidden="true">🏆</span> THE BADGE GOAL
            </h2>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '24px',
              background: 'rgba(212,168,67,0.07)',
              border: '1.5px solid rgba(212,168,67,0.4)',
              borderRadius: '16px', padding: '24px 28px',
              maxWidth: '620px', margin: '0 auto',
            }}>
              <img
                src="/roadmap-notes/2000-days-of-leetcode.jpeg"
                alt="LeetCode 2000 Days Badge"
                style={{ width: 120, height: 120, objectFit: 'contain', borderRadius: '12px', flexShrink: 0 }}
              />
              <div>
                <p style={{ color: '#f0d060', fontWeight: 900, fontSize: '1.05rem', marginBottom: '4px', letterSpacing: '0.04em' }}>
                  LeetCode 2,000 Days Badge
                </p>
                <p style={{ color: '#fff', fontWeight: 700, fontSize: '0.88rem', marginBottom: '10px' }}>
                  Badge target: 20 Jun 2032 · Sunday · Day 2,000
                </p>
                <p style={{ color: 'rgba(200,210,220,0.8)', fontSize: '0.78rem', lineHeight: 1.6, marginBottom: '10px' }}>
                  1 LeetCode problem every single day — Day 1 (30 Dec 2026) through Day 2,000 (20 Jun 2032).
                  The account is created today. The streak begins tomorrow.
                </p>
                <a href="https://leetcode.com/problemset/" target="_blank" rel="noopener noreferrer"
                   className="day001-card-link">
                  Open LeetCode →
                </a>
              </div>
            </div>
          </section>
        )}

        <footer className="day001-hashtags">
          {day.hashtags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </footer>
      </div>
    </div>
  );
}

export default function Day000() {
  return <SetupDay day={DAY0} />;
}

export function Day000Mon() {
  return <Navigate to="/day-000" replace />;
}

export function Day000Tue() {
  return <Navigate to="/day-000" replace />;
}
