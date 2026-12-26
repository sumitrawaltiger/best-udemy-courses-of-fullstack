import { useEffect, useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import './Day001.css';

const MON = {
  id: 'mon',
  datetime: 'Setup 1 of 2 · Mon 28 Dec 2026',
  tags: ['~66 Months', '2000 Days', 'Setup 1 of 2', 'Mon 28 Dec 2026'],
  theme: 'ACCOUNTS · ROUTINE · ROADMAP · MONDAY',
  profileRole: '2000 DAYS · SETUP 1 OF 2',
  progressWidth: '0.03%',
  prev: { href: '/', label: 'Home' },
  next: { href: '/day-000-tue', label: 'Tue 29 Dec →' },
  hashtags: ['#Day0', '#Setup', '#Monday', '#2000Days'],
  summary: (
    <>
      <strong>Monday 28 Dec 2026 — day 1 of 2 for accounts and the study system.</strong>{' '}
      Create{' '}
      <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="day001-inline-link">
        GitHub
      </a>{' '}
      and Netlify, sign in to the course platforms, lock the 4:00 AM routine, and walk the
      2,000-day roadmap once. Tuesday finishes the prerequisites before Day 1.
    </>
  ),
  checklistTitle: 'SETUP CHECKLIST — ACCOUNTS',
  checklist: [
    {
      title: 'GitHub',
      text: 'created a GitHub account so every skill from Python through System Design has a remote home',
    },
    {
      title: 'Netlify',
      text: 'connected a Netlify account so projects can ship to the web from the first week',
    },
    {
      title: 'Course platforms',
      text: 'signed in to the course platforms (Ashok IT, Udemy, ChaiCode, KodeKloud) so Day 1 starts with zero friction',
    },
    {
      title: 'Study routine',
      text: 'locked the routine: wake 4:00 AM → study 4:30–7:30 AM IST (UTC+5:30, 3 hrs/day), every day for 2,000 days',
    },
    {
      title: 'The roadmap',
      text: 'reviewed the full ~66-month plan — 20 skills × 100 days each, Day 1 on Wed 30 Dec 2026, ending Sun 20 Jun 2032. NexusAI is built daily throughout',
    },
  ],
  sections: [
    {
      icon: '🔐',
      title: 'ACCOUNTS & PLATFORMS',
      columns: 3,
      cards: [
        {
          icon: '🐙',
          title: 'GitHub',
          titleClass: 'card-title-purple',
          subtitle: 'Code Home',
          description:
            'Create a GitHub account. Every project, from Skill 01 through Skill 20, gets committed and pushed here.',
          link: { href: 'https://github.com', label: 'Create GitHub account →', external: true },
        },
        {
          icon: '🚀',
          title: 'Netlify',
          titleClass: 'card-title-lime',
          subtitle: 'Ship to the Web',
          description:
            'Connect Netlify to GitHub so apps deploy automatically. This site (sumit-rawal.online) is hosted the same way.',
          link: { href: 'https://netlify.com', label: 'Set up Netlify →', external: true },
        },
        {
          icon: '🎓',
          title: 'Course Platforms',
          titleClass: 'card-title-pink',
          subtitle: 'Where I Learn',
          description:
            'Sign in to the course platforms so every skill opens instantly. No account setup mid-journey.',
          link: { href: '/best-udemy-courses', label: 'See course picks →' },
        },
      ],
    },
    {
      icon: '🎯',
      title: 'STUDY SYSTEM',
      columns: 2,
      cards: [
        {
          icon: '⏰',
          title: 'Daily Routine',
          titleClass: 'card-title-amber',
          subtitle: '4 AM Wake · Study 4:30–7:30 AM IST',
          description:
            'Wake at 4:00 AM → study 4:30–7:30 AM IST (UTC+5:30) — 3 focused hours, 7 days a week. The same slot is what finishes 2,000 days.',
          footer: '+ Consistency today, mastery tomorrow, freedom forever.',
        },
        {
          icon: '🗺️',
          title: 'The 2,000-Day Roadmap',
          titleClass: 'card-title-cyan',
          subtitle: '20 skills · Day 1 = 30 Dec 2026 · ends 20 Jun 2032',
          description:
            '20 skills × 100 days: Python → FastAPI → Agentic AI → JS → TS → React → Next → React Native → Express → Databases → J2SE → DSA → Spring Boot → Microservices → Quality Engineering → AWS → DevOps → DevSecOps → SRE → System Design. NexusAI is built daily throughout.',
          link: { href: '/roadmap', label: 'Open the full roadmap →' },
        },
      ],
    },
  ],
};

const TUE = {
  id: 'tue',
  datetime: 'Setup 2 of 2 · Tue 29 Dec 2026',
  tags: ['~66 Months', '2000 Days', 'Setup 2 of 2', 'Tue 29 Dec 2026'],
  theme: 'PREREQUISITES · PYTHON · NEXUSAI · TUESDAY',
  profileRole: '2000 DAYS · SETUP 2 OF 2',
  progressWidth: '0.05%',
  prev: { href: '/day-000-mon', label: '← Mon 28 Dec' },
  next: { href: '/agentic-day-1', label: 'Day 1 · Agentic AI →' },
  showBadge: true,
  hashtags: ['#Day0', '#Prerequisites', '#Tuesday', '#2000Days'],
  summary: (
    <>
      <strong>Tuesday 29 Dec 2026 — day 2 of 2, prerequisites before the journey.</strong>{' '}
      Install Python 3 and a virtual environment, confirm the toolchain still works, create the{' '}
      <a href="https://github.com/sumitrawaltiger/nexusai" target="_blank" rel="noopener noreferrer" className="day001-inline-link">
        NexusAI
      </a>{' '}
      repo, and open a LeetCode account. <strong>Day 1 (Wed 30 Dec 2026)</strong> starts with zero friction.
    </>
  ),
  checklistTitle: 'PREREQUISITES — DONE TODAY',
  checklist: [
    {
      title: 'Python 3',
      text: 'installed Python 3.12+ and confirmed python and pip are on the PATH — Skill 01 starts tomorrow',
    },
    {
      title: 'venv',
      text: 'created a throwaway virtual environment and activated it, so project dependencies stay isolated from day one',
    },
    {
      title: 'Editor ready for Python',
      text: 'added the VS Code Python extension and ran a one-line script from the terminal',
    },
    {
      title: 'Toolchain still works',
      text: 're-checked node -v, npm -v, and git --version so the toolchain is ready for Day 1',
    },
    {
      title: 'NexusAI repo',
      text: 'created the NexusAI GitHub repo, cloned it, added README and .gitignore, and pushed the init commit. Daily commits start on Day 1',
    },
    {
      title: 'LeetCode account',
      text: 'opened a LeetCode account. The daily streak starts Day 1 (30 Dec 2026) and runs through Day 2,000 (20 Jun 2032)',
    },
    {
      title: 'Ready for Day 1',
      text: 'Day 1 (30 Dec 2026) starts the 2,000-day plan. The two setup days — Mon 28 and Tue 29 — are complete',
    },
  ],
  sections: [
    {
      icon: '🐍',
      title: 'PYTHON PREREQUISITES',
      columns: 3,
      cards: [
        {
          icon: '🐍',
          title: 'Python 3',
          titleClass: 'card-title-lime',
          subtitle: 'Skill 01 Runtime',
          description:
            'Install Python 3.12 or newer from python.org and tick “Add python to PATH” on Windows. Tomorrow’s first skill assumes this is already done.',
          code: 'python --version   # 3.12+\npip --version',
          link: { href: 'https://www.python.org/downloads/', label: 'Download Python →', external: true },
        },
        {
          icon: '📦',
          title: 'venv',
          titleClass: 'card-title-green',
          subtitle: 'Isolated Environments',
          description:
            'A virtual environment keeps each project’s packages separate. Create one, activate it, and confirm the prompt changes before you install anything.',
          code: 'python -m venv .venv\n# Windows\n.venv\\Scripts\\activate\n# macOS / Linux\nsource .venv/bin/activate',
        },
        {
          icon: '🧩',
          title: 'VS Code Python',
          titleClass: 'card-title-blue',
          subtitle: 'Editor Support',
          description:
            'Install the Python extension, select the .venv interpreter, and run a one-line script so the editor and the terminal agree.',
          code: '// Extension id\nms-python.python\n\npython -c "print(\'ready\')"',
        },
      ],
    },
    {
      icon: '🚀',
      title: 'LAUNCH PAD',
      columns: 3,
      cards: [
        {
          icon: '🏗️',
          title: 'NexusAI Repo',
          titleClass: 'card-title-purple',
          subtitle: 'Capstone Init',
          description:
            'Create the NexusAI GitHub repo, clone it, add a README and .gitignore, and push the first commit. From Day 1, daily commits build the platform.',
          link: { href: 'https://github.com/sumitrawaltiger/nexusai', label: 'Open the NexusAI repo →', external: true },
        },
        {
          icon: '🏆',
          title: 'LeetCode Account',
          titleClass: 'card-title-amber',
          subtitle: 'Streak Starts Tomorrow',
          description:
            'Create the account today. One problem a day begins Day 1 (30 Dec 2026) and runs through Day 2,000 (20 Jun 2032).',
          link: { href: 'https://leetcode.com/problemset/', label: 'Open LeetCode →', external: true },
        },
        {
          icon: '🐍',
          title: 'Day 1 · Skill 01',
          titleClass: 'card-title-cyan',
          subtitle: 'Wed 30 Dec 2026',
          description:
            'Tomorrow the 2,000-day journey starts. Python foundations and the NexusAI capstone pick up from a machine that is already ready.',
          link: { href: '/agentic-day-1', label: 'Go to Day 1 →' },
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
  return <Navigate to="/day-000-mon" replace />;
}

export function Day000Mon() {
  return <SetupDay day={MON} />;
}

export function Day000Tue() {
  return <SetupDay day={TUE} />;
}
