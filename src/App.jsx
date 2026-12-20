import React, { useEffect, useState } from "react";
import "./styles.css";
import "./extra.css";
import "./ds/ds.css";
import LearningTracks from "./ds/components/LearningTracks.jsx";
import Opportunities from "./ds/components/Opportunities.jsx";
import Games from "./ds/components/Games.jsx";
import { Nav, HeroPoints, CodeWindow, AboutMore, Timeline } from "./hub.jsx";
import { Gifts, Advent, More, Projects, Extras, Headline, CATS, URLS } from "./more.jsx";
import Logo from "./Logo.jsx";
import { Github, Linkedin, Instagram } from "lucide-react";
import { Tree, Challenge, useProgress, Countdown, today } from "./features.jsx";



const tracks = [
  {
    icon: "💻",
    title: "Web Development",
    url: "https://www.geeksforgeeks.org/web-tech/web-technology/",
    description:
      "Build beautiful, responsive websites and turn your ideas into real products.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    icon: "🧠",
    title: "Data Structures & Algorithms",
    url: "https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/",
    description:
      "Strengthen your problem-solving skills and prepare for technical interviews.",
    tags: ["DSA", "Problem Solving", "Competitive Coding"],
  },
  {
    icon: "🤖",
    title: "AI & Machine Learning",
    url: "https://www.geeksforgeeks.org/machine-learning/machine-learning/",
    description:
      "Explore intelligent systems, machine learning models and the future of AI.",
    tags: ["Python", "ML", "AI", "Data Science"],
  },
  {
    icon: "📱",
    title: "App Development",
    description:
      "Create useful mobile experiences and bring your app ideas to life.",
    tags: ["Android", "Flutter", "React Native"],
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    description:
      "Learn how modern applications are deployed, managed and scaled.",
    tags: ["Cloud", "Linux", "Docker", "DevOps"],
  },
  {
    icon: "🎨",
    title: "UI/UX & Design",
    description:
      "Design thoughtful digital experiences that people love to use.",
    tags: ["Figma", "UI", "UX", "Prototyping"],
  },
];

const events = [
  {
    date: "01",
    month: "EVENT",
    type: "Workshop",
    title: "Code & Create",
    description:
      "A hands-on session to explore development, learn by building and meet fellow creators.",
    icon: "🛠️",
  },
  {
    date: "02",
    month: "EVENT",
    type: "Coding Challenge",
    title: "Algorithm Arena",
    description:
      "Put your problem-solving skills to the test and challenge yourself with coding.",
    icon: "⚡",
  },
  {
    date: "03",
    month: "EVENT",
    type: "Community",
    title: "Geek Meet",
    description:
      "Connect with developers, exchange ideas and discover new opportunities.",
    icon: "🤝",
  },
];

const team = [
  { name: "Community Lead", role: "Leadership", initials: "CL", color: "red" },
  { name: "Technical Lead", role: "Technology", initials: "TL", color: "green" },
  { name: "Event Lead", role: "Events", initials: "EL", color: "gold" },
  { name: "Design Lead", role: "Creative", initials: "DL", color: "blue" },
];

const INTERESTS = ["Web Development", "Data Structures & Algorithms", "AI & Machine Learning", "App Development", "Cloud & DevOps", "UI/UX Design", "Competitive Programming", "Content & Writing", "Design & Branding", "Events & Logistics", "Coding Contests", "Workshops", "Project Building", "Hackathons", "Technical Sessions"];
const EXPERIENCE = ["No experience yet", "Just started", "Comfortable", "Experienced"];
const faqs = [
  {
    question: "What is the GeeksforGeeks × VIT-AP community?",
    answer:
      "It is a student-driven tech community at VIT-AP focused on learning, collaboration, problem-solving and building practical skills through activities and events.",
  },
  {
    question: "Do I need prior coding experience to join?",
    answer:
      "Not at all! Beginners are welcome. The community is a place to start learning, ask questions, practice and grow alongside other students.",
  },
  {
    question: "What kind of activities can I expect?",
    answer:
      "Expect workshops, coding challenges, technical sessions, peer-learning opportunities, projects and community events.",
  },
  {
    question: "Can students from different branches join?",
    answer:
      "Absolutely. Curiosity and a willingness to learn matter more than your branch or current skill level.",
  },
  {
    question: "How can I become a part of the community?",
    answer:
      "Use the Join the Community section below to register your interest. You can also follow the community's official channels for announcements.",
  },
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="GeeksforGeeks VIT-AP home">
      <Logo />
      <span className="brand-cross">×</span>
      <span className="brand-vit">VIT-AP</span>
    </a>
  );
}

function ChristmasIntro({ onFinish }) {
  return (
    <div className="christmas-intro" onClick={onFinish}>
      <div className="intro-snow intro-snow-one" />
      <div className="intro-snow intro-snow-two" />
      <div className="intro-content">
        <span className="intro-kicker">A LITTLE HOLIDAY MAGIC</span>

        <div className="intro-brand">
          <Logo />
          <span>×</span>
          <strong>VIT-AP</strong>
        </div>

        <div className="intro-divider" />

        <h2>Code. Create. Celebrate.</h2>
        <p>Where curious minds make the season brighter.</p>

        <div className="intro-loading">
          <span />
        </div>

        <button className="intro-skip" onClick={onFinish}>
          Skip intro <span>→</span>
        </button>
      </div>
      <div className="intro-bottom-note">MADE FOR THE CURIOUS</div>
    </div>
  );
}

function ChristmasLights() {
  return (
    <div className="christmas-lights" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}

function Snowfall() {
  return <div className="snowfall" aria-hidden="true" />;
}

function SectionHeading({ eyebrow, title, highlight, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <span>{highlight}</span>
      </h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [cat, setCat] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => { try { return localStorage.getItem("theme") === "dark"; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {} }, [dark]);
  const [activeFaq, setActiveFaq] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", branch: "", year: "", interests: [], skills: "", experience: "", motivation: "" });
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [solved, solve] = useProgress();
  const [day, setDay] = useState(null);
  const pick = d => { setDay(d); setTimeout(() => document.getElementById("solve")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60); };
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroVisible(false), 3400);
    return () => window.clearTimeout(timer);
  }, []);

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const toggleInterest = (i) => {
    setForm((f) => ({ ...f, interests: f.interests.includes(i) ? f.interests.filter((x) => x !== i) : [...f.interests, i] }));
    setErrors((e) => ({ ...e, interests: undefined }));
  };
  const summary = [`Name: ${form.name}`, `Email: ${form.email}`, `Branch: ${form.branch}`, `Year: ${form.year}`, `Interests: ${form.interests.join(", ")}`, `Skills: ${form.skills || "-"}`, `Experience: ${form.experience}`, `Why join: ${form.motivation}`].join("\n");
  useEffect(() => {
    const apply = () => { try { const p = sessionStorage.getItem("gfg-prefill-interest"); if (p) { setForm((f) => ({ ...f, interests: f.interests.includes(p) ? f.interests : [...f.interests, p] })); sessionStorage.removeItem("gfg-prefill-interest"); } } catch {} };
    apply(); addEventListener("gfg-prefill", apply); return () => removeEventListener("gfg-prefill", apply);
  }, []);
  const submitForm = (event) => {
    event.preventDefault();
    const err = {};
    if (!form.interests.length) err.interests = "Pick at least one area of interest.";
    if (!form.experience) err.experience = "Please pick your experience level.";
    if (form.motivation.trim().length < 20) err.motivation = "Tell us a little more (at least 20 characters).";
    setErrors(err);
    if (Object.keys(err).length) return;
    setSent(true);
    navigator.clipboard?.writeText(summary).then(() => setCopied(true)).catch(() => setCopied(false));
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={dark ? "app dark-mode" : "app"} id="home">
      <Extras close={setMenuOpen} />
      {introVisible && <ChristmasIntro onFinish={() => setIntroVisible(false)} />}
      <ChristmasLights />
      <Snowfall />

      <div className="holiday-ribbon">
        <span>✦</span> A season of learning, building & giving back{" "}
        <span>✦</span>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <Brand />

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
            <Nav close={closeMenu} />
            <a className="nav-join" href="#join" onClick={closeMenu}>
              Join Community <span>↗</span>
            </a>
            <button
              className="theme-toggle"
              onClick={() => setDark(!dark)}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {dark ? "☀️" : "🌙"}
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-decor hero-decor-one">✳</div>
          <div className="hero-decor hero-decor-two">✦</div>
          <div className="hero-decor hero-decor-three">❄</div>

          <div className="hero-container">
            <div className="hero-copy">
              <div className="hero-pill">
                <span className="pill-dot" />
                THE TECH COMMUNITY AT VIT-AP
              </div>

              <Headline />

              <p className="hero-description">A student chapter at VIT-AP University where you learn to code, build projects and compete together.</p>
              <HeroPoints />

              <div className="hero-actions">
                <a href="#join" className="button button-primary">
                  Join the Community <span>↗</span>
                </a>
                <a href="#about" className="button button-secondary">
                  Explore Community <span>↓</span>
                </a>
              </div>
              <CodeWindow />

              <div className="hero-social-proof">
                <div className="avatar-stack">
                  <span>G</span>
                  <span>V</span>
                  <span>+</span>
                </div>
                <div>
                  <strong>Learn. Collaborate. Innovate.</strong>
                  <small>One community. Endless possibilities.</small>
                </div>
              </div>
            </div>

            <div className="hero-visual tree-visual">
              <Tree solved={solved} onPick={pick} />
              <p>{Object.keys(solved).length}/25 ornaments lit</p>
              <Gifts count={Object.keys(solved).length} />
              {today && <button className="button button-primary" onClick={() => setDay(today)}>Solve today’s challenge</button>}
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span>01 / 06</span>
          </div>
        </section>

        <section className="stats-strip" aria-label="Community values">
          <div className="stats-inner">
            <div><strong>01</strong><span>Learn by doing</span></div>
            <div><strong>02</strong><span>Build real projects</span></div>
            <div><strong>03</strong><span>Grow as a team</span></div>
            <div><strong>04</strong><span>Share what you know</span></div>
          </div>
        </section>

        <Countdown />

        <section className="about-section section-pad" id="about">
          <div className="about-grid">
            <div className="about-visual">
              <div className="about-image-card">
                <div className="about-image-top">
                  <span>THE COMMUNITY SPIRIT</span>
                  <span>✳</span>
                </div>
                <div className="about-big-symbol"><Logo /><span>×</span><span>VIT-AP</span></div>
                <div className="about-image-caption">
                  <strong>Curiosity brings us together.</strong>
                  <span>Possibility takes us forward.</span>
                </div>
                <div className="about-snowflake">❄</div>
              </div>
              <div className="about-sticker">LEARN<br />TOGETHER<br /><span>✦</span></div>
            </div>

            <div className="about-copy">
              <SectionHeading
                eyebrow="WHO WE ARE"
                title="More than a club."
                highlight={<span className="nobreak">A community.</span>}
                description="A space where ideas turn into action and learning never happens alone."
              />
              <p>
                GeeksforGeeks × VIT-AP brings students together through
                technology, creativity and collaboration. We believe that
                everyone has the potential to build something extraordinary
                when they have the right people and opportunities around them.
              </p>
              <p>
                Whether you're writing your first line of code or exploring
                your next big idea, there's a place for you here.
              </p>
              <a href="#join" className="text-link">Find your people <span>↗</span></a>
            </div>
          </div>
        </section>

        <AboutMore />

        <section className="community-section section-pad" id="community">
          <div className="community-inner">
            <div className="community-copy">
              <span className="eyebrow">BETTER, TOGETHER</span>
              <h2>
                Your people.
                <br />
                Your <span>next big idea.</span>
              </h2>
              <p>
                The best part of learning is having people to share the journey
                with. Find collaborators, exchange knowledge, get inspired and
                celebrate every little win.
              </p>
              <a href="#join" className="button button-light">Become a part of it <span>↗</span></a>
            </div>
            <div className="community-art orbit-art">
              <svg viewBox="0 0 400 400" className="orbit__svg" role="img" aria-label="GFG × VIT-AP orbit">
                <defs><radialGradient id="orbitGlow"><stop offset="0%" stopColor="#43e07f" stopOpacity=".55" /><stop offset="70%" stopColor="#43e07f" stopOpacity=".08" /><stop offset="100%" stopColor="#43e07f" stopOpacity="0" /></radialGradient>
                  <linearGradient id="orbitRing" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e8b23a" /><stop offset="1" stopColor="#43e07f" /></linearGradient></defs>
                <circle cx="200" cy="200" r="160" fill="url(#orbitGlow)" />
                {[["a", 150, 62, 1.5], ["b", 128, 52, 1.2], ["c", 104, 40, 1]].map(([k, rx, ry, w]) => <g key={k} className={"orbit__ring orbit__ring--" + k}><ellipse cx="200" cy="200" rx={rx} ry={ry} fill="none" stroke="url(#orbitRing)" strokeWidth={w} opacity=".8" /></g>)}
                {[["💡", 9, -28, 150, 62], ["✦", 12, 34, 128, 52], ["🚀", 15, 78, 104, 40]].map(([e, dur, rot, rx, ry]) => <g key={e} transform={`rotate(${rot} 200 200)`}><text fontSize="20" textAnchor="middle" dominantBaseline="central" fill="#ffd35a">{e}<animateMotion dur={dur + "s"} repeatCount="indefinite" path={`M ${200 - rx},200 a ${rx},${ry} 0 1,0 ${2 * rx},0 a ${rx},${ry} 0 1,0 ${-2 * rx},0`} /></text></g>)}
                <circle cx="200" cy="200" r="82" fill="#0b2a20" opacity=".96" /><circle cx="200" cy="200" r="82" fill="none" stroke="url(#orbitRing)" strokeWidth="1.5" opacity=".8" />
                <foreignObject x="120" y="128" width="160" height="144"><div xmlns="http://www.w3.org/1999/xhtml" className="orbit-brand"><Logo /><span>×</span><b>VIT-AP</b></div></foreignObject>
              </svg>
            </div>
          </div>
        </section>

        <div className="ds" data-theme={dark ? "dark" : "light"}><LearningTracks /></div>

        <section className="quote-section">
          <div className="quote-decoration">“</div>
          <div className="quote-content">
            <span className="eyebrow">A LITTLE REMINDER</span>
            <h2>
              Great things happen when
              <span> curious minds come together.</span>
            </h2>
            <p>Don't just learn about the future. Help build it.</p>
          </div>
          <div className="quote-snow">✳</div>
        </section>



        <Advent solved={solved} openUpTo={today} onPick={pick} panel={day ? <Challenge key={day} day={day} solved={solved[day]} onSolve={solve} /> : null} />
        <Timeline />
        <div className="ds" data-theme={dark ? "dark" : "light"}><Opportunities /></div>
        <More ids={["news", "gallery", "sponsors"]} />
        <Projects />
        <section className="extra section-pad" id="arcade" style={{ paddingBottom: 0 }}><div className="section-container"><h2>Festive arcade</h2><p>Three quick games for a break between challenges: a timed quiz, a bug hunt and a project idea spinner.</p></div></section>
        <div className="ds" data-theme={dark ? "dark" : "light"}><Games /></div>
        <More ids={["contact"]} />

        <section className="team-section section-pad" id="team">
          <div className="section-container">
            <SectionHeading
              eyebrow="OUR TEAM"
              title="A team that"
              highlight="makes it happen."
              description="A community grows when people step up, share their strengths and make space for others."
            />
            <div className="team-grid">
              {team.map((person) => (
                <article className="team-card" key={person.name}>
                  <div className={`team-avatar avatar-${person.color}`}>
                    <span>{person.initials}</span>
                    <i>✦</i>
                  </div>
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                </article>
              ))}
            </div>
            <p className="team-note">More minds. More ideas. One community.</p>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="faq-layout">
            <div className="faq-intro">
              <SectionHeading
                eyebrow="FAQS"
                title="Curious?"
                highlight="We've got answers."
                description="A few things you might want to know before joining us."
              />
              
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className={`faq-item ${activeFaq === index ? "faq-active" : ""}`} key={faq.question}>
                  <button
                    className="faq-question"
                    onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                    aria-expanded={activeFaq === index}
                  >
                    <span>{faq.question}</span>
                    <i>{activeFaq === index ? "−" : "+"}</i>
                  </button>
                  {activeFaq === index && <p className="faq-answer">{faq.answer}</p>}
                </div>
              ))}
              <a href="#join" className="text-link faq-more">Still have questions? Join us <span>↗</span></a>
            </div>
          </div>
        </section>

        <section className="join-section section-pad" id="join">
          <div className="join-container">
            <div className="join-copy">
              <span className="eyebrow">YOUR STORY STARTS HERE</span>
              <h2>
                Ready to make
                <span> something awesome?</span>
              </h2>
              <p>
                Take the first step. Tell us a little about yourself and
                register your interest in the GeeksforGeeks × VIT-AP community.
              </p>
              <div className="join-promise">
                <span>✦</span>
                <div>
                  <strong>Come as you are.</strong>
                  <small>Bring your curiosity. We'll grow together.</small>
                </div>
              </div>
            </div>

            <div className="join-form-card">
              {sent ? (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <span className="eyebrow">THANK YOU</span>
                  <h3>You're on your way!</h3>
                  <p>
                    {copied ? "The details below have been copied to your clipboard. " : "Copy the details below. "}Send them to a core team member. Nothing has been submitted online.
                  </p>
                  <pre className="copybox">{summary}</pre>
                  <button className="button button-primary" onClick={() => { setSent(false); setCopied(false); }}>
                    Submit another response
                  </button>
                </div>
              ) : (
                <>
                  <div className="form-heading">
                    <span className="eyebrow">LET'S GET TO KNOW YOU</span>
                    <h3>Join the community.</h3>
                    <p>Fill in the details below to get started.</p>
                  </div>
                  <form onSubmit={submitForm}>
                    <label>
                      Your name
                      <input
                        type="text"
                        name="name"
                        placeholder="e.g. Alex Johnson"
                        value={form.name}
                        onChange={updateForm}
                        required
                      />
                    </label>
                    <label>
                      Email address
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={updateForm}
                        required
                      />
                    </label>
                    <div className="form-row">
                      <label>
                        Branch
                        <input
                          type="text"
                          name="branch"
                          placeholder="e.g. CSE"
                          value={form.branch}
                          onChange={updateForm}
                          required
                        />
                      </label>
                      <label>
                        Year
                        <select name="year" value={form.year} onChange={updateForm} required>
                          <option value="">Select</option>
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="4th Year">4th Year</option>
                        </select>
                      </label>
                    </div>
                    <fieldset className="join-group">
                      <legend>Areas of interest *</legend>
                      <div className="chips join-chips">{INTERESTS.map((i) => <button type="button" key={i} aria-pressed={form.interests.includes(i)} onClick={() => toggleInterest(i)}>{i}</button>)}</div>
                      {errors.interests && <span className="join-error" role="alert">{errors.interests}</span>}
                    </fieldset>
                    <label>
                      Skills (optional)
                      <input type="text" name="skills" placeholder="e.g. JavaScript, Python, Figma" value={form.skills} onChange={updateForm} />
                    </label>
                    <fieldset className="join-group">
                      <legend>Experience level *</legend>
                      <div className="chips join-chips">{EXPERIENCE.map((x) => <button type="button" key={x} aria-pressed={form.experience === x} onClick={() => { setForm((f) => ({ ...f, experience: x })); setErrors((e) => ({ ...e, experience: undefined })); }}>{x}</button>)}</div>
                      {errors.experience && <span className="join-error" role="alert">{errors.experience}</span>}
                    </fieldset>
                    <label>
                      Why do you want to join? *
                      <textarea name="motivation" rows="4" placeholder="What are you hoping to learn or build?" value={form.motivation} onChange={updateForm} />
                    </label>
                    {errors.motivation && <span className="join-error" role="alert">{errors.motivation}</span>}
                    <button type="submit" className="button button-primary form-submit">
                      Register my interest <span>↗</span>
                    </button>
                    <small className="form-disclaimer">
                      Nothing is submitted online. Your details are copied for you to share.
                    </small>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Brand />
            <p>
              A community of curious minds building skills, sharing ideas and
              creating what's next.
            </p>
          </div>
          <div className="footer-links">
            <div><strong>Explore</strong><a href="#about">About</a><a href="#learn">Learning tracks</a><a href="#events">Opportunities</a><a href="#advent">Advent challenges</a><a href="#timeline">Events</a></div>
            <div><strong>Play &amp; build</strong><a href="#arcade">Festive arcade</a><a href="#projects">Project ideas</a><a href="#community">Community</a><a href="#team">Team</a><a href="#faq">FAQs</a></div>
            <div><strong>Resources</strong><a href="https://www.geeksforgeeks.org/" target="_blank" rel="noreferrer">GeeksforGeeks ↗</a><a href="https://www.geeksforgeeks.org/problem-of-the-day" target="_blank" rel="noreferrer">Problem of the Day ↗</a><a href="#join">Join the community</a><a href="#contact">Contact</a></div>
          </div>
        </div>
        <div className="socials">
          <a href="https://github.com/GFGVITAP" target="_blank" rel="noreferrer"><Github /> GitHub</a>
          <a href="https://www.linkedin.com/company/geeks-for-geeks-vitap/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
          <a href="https://www.instagram.com/geeksforgeeks_vitap/" target="_blank" rel="noreferrer"><Instagram /> Instagram</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 GeeksforGeeks × VIT-AP Community. All rights reserved.</span>
          <span>Made with curiosity <b>♥</b> and a little holiday magic.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
