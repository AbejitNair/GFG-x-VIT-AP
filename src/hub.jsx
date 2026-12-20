import React, { useEffect, useState } from "react";
export function Nav({ close }) {
  useEffect(() => {
    const h = document.querySelector(".site-header"); let t;
    const wait = () => { clearTimeout(t); t = setTimeout(() => { if (scrollY > 120 && !(matchMedia("(hover: hover)").matches && h.matches(":hover")) && !h.querySelector("details[open], .nav-open, :focus-visible")) h.classList.add("hide"); }, 3000); };
    const show = () => { h.classList.remove("hide"); wait(); };
    const mouse = e => e.clientY < 90 && show();
    let y = scrollY; const scrolled = () => { if (Math.abs(scrollY - y) > 6) show(); y = scrollY; };
    addEventListener("scroll", scrolled, { passive: true }); addEventListener("mousemove", mouse); h.addEventListener("focusin", show); h.addEventListener("mouseleave", wait);
    return () => { clearTimeout(t); removeEventListener("scroll", scrolled); removeEventListener("mousemove", mouse); h.removeEventListener("focusin", show); h.removeEventListener("mouseleave", wait); };
  }, []);
  const link = ([h, t]) => <a key={h} href={"#" + h} onClick={e => { e.currentTarget.closest("details")?.removeAttribute("open"); close(); }}>{t}</a>;
  return <>
    {[["home", "Home"], ["about", "About"], ["why", "Why Join"], ["learn", "Learn"], ["advent", "Challenges"], ["timeline", "Events"]].map(link)}
    <details className="explore" onBlur={e => !e.currentTarget.contains(e.relatedTarget) && e.currentTarget.removeAttribute("open")} onKeyDown={e => e.key === "Escape" && e.currentTarget.removeAttribute("open")}>
      <summary>Explore ▾</summary>
      <div>{[["events", "What you can do"], ["news", "Announcements"], ["gallery", "Gallery"], ["sponsors", "Sponsors"], ["projects", "Project ideas"], ["arcade", "Festive arcade"], ["contact", "Contact"]].map(link)}</div>
    </details>
    {[["team", "Team"], ["faq", "FAQs"]].map(link)}
  </>;
}
export const HeroPoints = () => <dl className="hero-points">
  {[["What we offer", "Learning tracks, workshops, coding contests and project teams."], ["Why join", "Build real skills with peers. Every branch and year, beginners welcome."]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
</dl>;
const CODE = `const chapter = {
  name: "GfG × VIT-AP",
  learn: ["DSA", "Web", "AI/ML"],
  build: "real projects",
  compete: true,
  openTo: "all students"
};

chapter.welcome(you); // 🎄`;
export function CodeWindow() {
  const [n, setN] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches ? CODE.length : 0);
  useEffect(() => { if (n >= CODE.length) return; const t = setTimeout(() => setN(n + 1), 45); return () => clearTimeout(t); }, [n]);
  return <figure className="code-window"><figcaption><i /><i /><i /> chapter.js</figcaption><pre aria-label={CODE}>{CODE.slice(0, n)}<b className="caret" /></pre></figure>;
}
const cards = list => <div className="cards">{list.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>;
export const AboutMore = () => <>
  <section className="extra section-pad"><div className="section-container"><h2>What we actually do</h2>{cards([
    ["What we do", "Peer learning, coding practice, contests, workshops and project teams through the year."],
    ["Our mission", "Help every interested student go from a first line of code to confident problem solving."],
    ["Our vision", "A campus where students learn in the open and build things that matter."],
    ["What makes us different", "Students learning from students, daily challenges you can run in the browser, and progress you can see."],
    ["Who can participate", "Any VIT-AP student, from any branch or year. No experience needed."],
    ["What you’ll experience", "DSA, web, AI, app and cloud learning, team builds, competitions and demos."]])}</div></section>
  <section className="extra section-pad why" id="why"><div className="section-container"><h2>Why join us?</h2>{cards([
    ["🚀 Technical growth", "Learn programming, development and emerging technologies."],
    ["🤝 Community", "Collaborate with students who share your interests."],
    ["🏆 Competitions", "Participate in coding contests and technical challenges."],
    ["🛠️ Projects", "Turn ideas into practical projects and experiences."]])}</div></section>
</>;
const V = "https://vtapp.vitap.ac.in/events/";
const EVENTS = [
  ["Upcoming", "Competitions", "1–25 December 2026", "Advent coding challenge", "A new problem each day, right on this site.", "#advent"],
  ["Upcoming", "Workshops", "Date to be announced (sample)", "Git and GitHub basics", "Version control for your first team project."],
  ["Upcoming", "Community", "Date to be announced (sample)", "Winter build night", "Form a team and ship something in an evening."],
  ["Past", "Competitions", "9–10 December 2023", "AI Mania", "A prompting competition: AI covers, images and video, held in CB 105.", V + "ai-mania"],
  ["Past", "Community", "VTApp tech fest", "Geek Olympics", "VR games, Forza Horizon and Mortal Kombat.", V + "geek-olympics"]
];
export function Timeline() {
  const [f, setF] = useState("All");
  return <section className="extra section-pad" id="timeline"><div className="section-container"><h2>Events and activities</h2>
    <div className="chips">{["All", "Upcoming", "Past", "Competitions", "Workshops", "Community"].map(x => <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>)}</div>
    <ol className="timeline">{EVENTS.filter(e => f === "All" || e.includes(f)).map(([when, type, date, title, text, href]) => <li key={title} className={when}><details>
      <summary><small>{date} · {type}</small><strong>{title}</strong></summary><p>{text} {href && <a href={href} {...(href[0] !== "#" && { target: "_blank", rel: "noreferrer" })}>Details →</a>}</p>
    </details></li>)}</ol></div></section>;
}
