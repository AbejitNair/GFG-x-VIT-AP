import React, { useEffect, useState } from "react";
const G = "https://www.geeksforgeeks.org/";
export const CATS = ["Build", "Fundamentals", "Data & AI", "Build", "Infrastructure", "Design"];
export const URLS = { 3: G + "java/java/", 4: G + "devops/devops-tutorial/", 5: G + "websites-apps/software-and-tools-a-to-z-list/" };
export function party() {
  for (let i = 0; i < 36; i++) {
    const e = document.createElement("b"); e.className = "conf"; e.textContent = ["🎉", "⭐", "❄️", "🍬"][i % 4];
    e.style.left = Math.random() * 100 + "%"; e.style.animationDelay = Math.random() / 2 + "s";
    (document.querySelector("dialog[open]") || document.body).append(e); setTimeout(() => e.remove(), 2600);
  }
}
const GIFTS = [[0, "Welcome gift: test the smallest input first."], [1, "Badge: Helpful Elf"], [5, "Dare: explain a solution to a friend."], [12, "Badge: Reindeer Coder"], [25, "Christmas Legend!"]];
export function Gifts({ count }) {
  const [got, setGot] = useState(() => { try { const v = JSON.parse(localStorage.getItem("gifts")); return Array.isArray(v) ? v : []; } catch { return []; } });
  const [msg, setMsg] = useState("Open a gift under the tree.");
  const open = i => {
    const [need, text] = GIFTS[i];
    if (count < need) return setMsg(`Solve ${need} challenges to open this gift.`);
    setMsg(text);
    if (!got.includes(i)) { const n = [...got, i]; setGot(n); try { localStorage.setItem("gifts", JSON.stringify(n)); } catch {} party(); }
  };
  return <><div className="gift-row">{GIFTS.map((_, i) => <button key={i} className={got.includes(i) ? "opened" : ""} onClick={() => open(i)} aria-label={`Gift ${i + 1}`}>{got.includes(i) ? "🎉" : "🎁"}</button>)}</div><p role="status">{msg}</p></>;
}
const level = d => d <= 8 ? "Easy" : d <= 17 ? "Medium" : "Hard";
export function stats(solved) {
  const stamp = v => Math.round(new Date(v) / 864e5);
  const dates = [...new Set(Object.values(solved).filter(v => typeof v === "string"))].map(stamp).sort((a, b) => a - b);
  let run = 0, best = 0, prev;
  dates.forEach(d => { run = d - prev === 1 ? run + 1 : 1; prev = d; best = Math.max(best, run); });
  const current = stamp(new Date().toDateString()) - prev <= 1 ? run : 0;
  const keys = Object.keys(solved), n = keys.length;
  const badges = [["First Steps", n >= 1], ["Three-Day Streak", best >= 3], ["Seven-Day Streak", best >= 7], ["Problem Solver", n >= 10], ["Perfect Week", [1,2,3,4,5,6,7].every(d => solved[d])], ["Advent Champion", n >= 25], ["Christmas Legend", n >= 25 && best >= 25]];
  return { keys, n, current, best, badges, pts: keys.reduce((s, d) => s + { Easy: 100, Medium: 200, Hard: 300 }[level(+d)], 0) };
}
export function Advent({ solved, openUpTo, onPick, panel }) {
  const { keys, n, current, best, badges } = stats(solved);
  return <section className="extra section-pad" id="advent"><div className="section-container">
    <h2>25 days of code challenges</h2>
    <p>{n} solved · {25 - n} to go · {n * 4}% · streak {current} (best {best}) · score {keys.reduce((s, d) => s + { Easy: 100, Medium: 200, Hard: 300 }[level(+d)], 0)}{import.meta.env.DEV && openUpTo === 25 && " · DEVELOPMENT MODE"}</p>
    <progress max="25" value={n} aria-label="Challenges solved" />
    <div className="doors">{Array.from({ length: 25 }, (_, i) => { const d = i + 1; return <button key={d} disabled={!solved[d] && d > openUpTo} className={solved[d] ? "done" : ""} onClick={() => onPick(d)}><b>{solved[d] ? "✓" : d}</b><small>{level(d)}</small></button>; })}</div>
    <div id="solve" className="inline-challenge">{panel || <p>Pick an open door above, or tap a glowing ornament on the tree.</p>}</div>
    <div className="chips">{badges.map(([b, ok]) => <span key={b} className={ok ? "earned" : ""}>{ok ? "🏅" : "🔒"} {b}</span>)}</div>
  </div></section>;
}
const SECTIONS = [
  ["news", "Announcements", [["Sample", "Winter recruitment", "Date to be announced."], ["Now on this site", "Advent challenge", "A new door each day until 25 December.", "#advent", "Open calendar"]]],
  ["gallery", "Gallery and showcase", [["Placeholder", "💻 Workshops", "Add real photos."], ["Placeholder", "🏆 Student projects", "Add member work."], ["Placeholder", "🎄 Festive events", "Add real photos."]]],
  ["sponsors", "Sponsors and partners", [["Placeholder", "Your organisation", "Partner details go here."]]],
  ["contact", "Contact", [["Code", "GitHub", "Our projects and repositories.", "https://github.com/GFGVITAP", "Open GitHub"], ["Updates", "LinkedIn", "Chapter news and posts.", "https://www.linkedin.com/company/geeks-for-geeks-vitap/", "Open LinkedIn"], ["Photos", "Instagram", "Event photos and behind-the-scenes moments.", "https://www.instagram.com/geeksforgeeks_vitap/", "Open Instagram"]]]];
export function More({ ids }) {
  return <>
    {SECTIONS.filter(([id]) => !ids || ids.includes(id)).map(([id, title, items]) => <section key={id} id={id} className="extra section-pad"><div className="section-container"><h2>{title}</h2><div className="cards">
      {items.map(([tag, name, text, href, cta]) => <article key={name}><small>{tag}</small><h3>{name}</h3><p>{text}</p>{href && <a href={href} {...(href[0] !== "#" && { target: "_blank", rel: "noreferrer" })}>{cta} →</a>}</article>)}
    </div></div></section>)}
  </>;
}
export function Extras({ close }) {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const scroll = () => {
      setUp(scrollY > 600);
      let id = "home";
      document.querySelectorAll("section[id]").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id; });
      const tab = { community: "why", events: "x", news: "x", gallery: "x", sponsors: "x", projects: "x", arcade: "x", contact: "x" }[id] || id;
      document.querySelectorAll(".main-nav > a:not(.nav-join)").forEach(a => a.classList.toggle("on", a.hash === "#" + tab));
      document.querySelector(".explore summary")?.classList.toggle("on", tab === "x");
      document.querySelectorAll(".explore a").forEach(a => a.classList.toggle("on", a.hash === "#" + id));
    };
    const key = e => e.key === "Escape" && close(false);
    addEventListener("scroll", scroll, { passive: true }); scroll(); addEventListener("keydown", key);
    return () => { removeEventListener("scroll", scroll); removeEventListener("keydown", key); };
  }, []);
  return up && <button className="to-top" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>↑</button>;
}

export function Headline() {
  const [alt, setAlt] = useState(false);
  useEffect(() => { const t = setInterval(() => setAlt(a => !a), 7000); return () => clearInterval(t); }, []);
  return <h1 className="swap">
    <span className={alt ? "" : "on"} aria-hidden={alt}>Think. Build.<br /><span className="hero-highlight">Grow together.</span></span>
    <span className={alt ? "on" : ""} aria-hidden={!alt}>Make this season<br />a little more<br /><span className="hero-highlight">geeky.</span></span>
  </h1>;
}

const IDEAS = [["Intermediate", "2–4", "Campus Lost & Found", "A searchable place for students to post and find misplaced items.", "React · Firebase · Maps"], ["Intermediate", "3–4", "Study Buddy Matcher", "Connect learners with peers by subject, goals and availability.", "React · Node.js · PostgreSQL"], ["Advanced", "2–3", "Smart Notes Search", "Organise notes and find concepts with semantic search.", "Python · Embeddings · FastAPI"], ["Beginner", "1–2", "Study Streak Tracker", "Log daily practice and watch your streak grow.", "HTML · CSS · JavaScript"], ["Beginner", "2–3", "Club Event Calendar", "A small site that lists upcoming club events.", "React · JSON"]];
export function Projects() {
  const [fav, setFav] = useState(() => { try { return JSON.parse(localStorage.getItem("favIdeas")) || []; } catch { return []; } });
  useEffect(() => { try { localStorage.setItem("favIdeas", JSON.stringify(fav)); } catch {} }, [fav]);
  return <section className="extra section-pad" id="projects"><div className="section-container"><h2>Project ideas</h2>
    <p>Curated example concepts, not student submissions. Star the ones you like, then find a team.</p>
    <div className="ideas">{IDEAS.map(([lv, team, t, d, st], i) => <article key={t} className="idea"><div className={"idea-art a" + (i % 3)}><span>{"</>"}</span><small>BUILD IDEA / 0{i + 1}</small></div>
      <div className="idea-body"><div className="idea-meta"><span>{lv} · Team {team}</span><button aria-pressed={fav.includes(t)} aria-label={"Favourite " + t} onClick={() => setFav(f => f.includes(t) ? f.filter(x => x !== t) : [...f, t])}>{fav.includes(t) ? "★" : "☆"}</button></div><h3>{t}</h3><p>{d}</p><small>{st}</small></div></article>)}</div>
    <a className="button button-primary" href="#join">Find a team</a></div></section>;
}
