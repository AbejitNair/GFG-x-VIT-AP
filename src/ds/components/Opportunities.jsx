import React from "react";
export default function Opportunities() {
  const items = [
    {
      id: 'contests',
      title: 'Coding Contests',
      icon: '🏁',
      accent: '#1b8a4b',
      description:
        'Timed problem-solving rounds where you compete on accuracy and speed. Great for interview practice.',
      details: ['Weekly practice rounds', 'Beginner-friendly problem sets', 'Live scoreboards'],
      status: 'Schedule not yet published',
      href: 'https://www.geeksforgeeks.org/contests/',
      cta: 'Browse contests',
    },
    {
      id: 'workshops',
      title: 'Workshops',
      icon: '🛠️',
      accent: '#2f6fed',
      description:
        'Hands-on sessions where you build something small and real in a single sitting, with mentors around.',
      details: ['Beginner to intermediate', 'Bring your laptop', 'Code along with mentors'],
      status: 'Schedule not yet published',
      href: 'https://www.geeksforgeeks.org/courses/',
      cta: 'Explore courses',
    },
    {
      id: 'projects',
      title: 'Project Building',
      icon: '🧱',
      accent: '#8b5cf6',
      description:
        'Form a small team, pick a problem, and ship a working prototype with guidance from seniors.',
      details: ['Team-based', 'Portfolio-ready output', 'Mentor check-ins'],
      status: 'Team formation not yet open',
      href: '#community',
      cta: 'See project ideas',
    },
    {
      id: 'hackathons',
      title: 'Hackathons',
      icon: '⚡',
      accent: '#f97316',
      description:
        'Short, intense build sprints. Theme reveal, teams of four, a demo and a judging round.',
      details: ['24–36 hour format', 'Themed problem statements', 'Demo and judging'],
      status: 'Theme not yet announced',
      href: 'https://www.geeksforgeeks.org/contests/',
      cta: 'See contests',
    },
    {
      id: 'sessions',
      title: 'Technical Sessions',
      icon: '🎤',
      accent: '#e11d48',
      description:
        'Talk-style sessions on topics like interview preparation, system design, and open source.',
      details: ['Speaker-led', 'Q&A included', 'Notes shared afterwards'],
      status: 'Speakers not yet confirmed',
      href: 'https://www.geeksforgeeks.org/videos/',
      cta: 'Watch videos',
    },
  ];

  const registerInterest = (title) => (e) => {
    e.preventDefault();
    try {
      sessionStorage.setItem('gfg-prefill-interest', title);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('gfg-prefill'));
    const el = document.getElementById('join');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="events" className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Coding opportunities</p>
          <h2 className="section-title">Things you can actually do.</h2>
          <p className="lede">
            Five kinds of activities run by the chapter. Click <strong>Register interest</strong> on
            any card — it scrolls to the form below and pre-fills it for you.
          </p>
        </header>

        <div className="grid grid--2">
          {items.map((it) => (
            <article key={it.id} className="card opp-card" style={{ '--accent': it.accent }}>
              <div className="opp-card__top">
                <span className="opp-card__icon" aria-hidden="true">
                  {it.icon}
                </span>
                <span className="status">{it.status}</span>
              </div>
              <h3>{it.title}</h3>
              <p className="card__text">{it.description}</p>
              <ul className="bullet-list">
                {it.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div className="opp-card__actions">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={registerInterest(it.title)}
                >
                  Register interest
                </button>
                <a
                  href={it.href}
                  className="btn btn--outline btn--sm"
                  {...(it.href.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                >
                  {it.cta} {it.href.startsWith('http') ? '↗' : ''}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}