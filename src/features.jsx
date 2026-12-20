import React, { useEffect, useState } from "react";
import days from "./data/challenges.json";
import { party } from "./more.jsx";

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const now = new Date();
const openUpTo = import.meta.env.DEV && location.search.includes("dev") ? 25 : now.getMonth() === 11 ? Math.min(25, now.getDate()) : 0;

function run(code, tests) {
  return new Promise(done => {
    const src = `onmessage=e=>{try{const f=new Function(e.data.code+';return solve')();postMessage({ok:e.data.tests.filter(t=>JSON.stringify(f(...structuredClone(t[0])))===JSON.stringify(t[1])).length})}catch(x){postMessage({err:x.message})}}`;
    const w = new Worker(URL.createObjectURL(new Blob([src])));
    const end = r => { clearTimeout(t); w.terminate(); done(r); };
    const t = setTimeout(() => end({ err: "Time limit exceeded" }), 3000);
    w.onmessage = e => end(e.data);
    w.onerror = () => end({ err: "Could not run code in this browser" });
    w.postMessage({ code, tests });
  });
}

export function Modal({ onClose, children }) {
  return <dialog className="modal" ref={d => d && !d.open && d.showModal()} onClose={onClose}>
    <button className="modal-x" onClick={onClose} aria-label="Close">✕</button>{children}
  </dialog>;
}

export function Challenge({ day, solved, onSolve }) {
  const c = days[day - 1];
  const [code, setCode] = useState(() => load("code" + day, `function solve(${c.args}) {\n  \n}`));
  const [msg, setMsg] = useState("");
  const [hint, setHint] = useState(false);
  const submit = async () => {
    setMsg("Running…");
    const r = await run(code, c.tests);
    if (r.err) return setMsg("Error: " + r.err);
    if (r.ok < c.tests.length) return setMsg(`${r.ok} of ${c.tests.length} tests passed. Try again.`);
    onSolve(day); party(); setMsg("🎉 All tests passed. Your ornament is lit!");
  };
  return <>
    <span className="section-kicker">DAY {day} {solved && "· SOLVED"}</span>
    <h3>{c.title}</h3><p>{c.task}</p>
    <div className="examples">{c.tests.slice(0, 2).map(([a, e], i) => <p key={i}><b>Example {i + 1}</b><code>solve({a.map(v => JSON.stringify(v)).join(", ")})</code><code>→ {JSON.stringify(e)}</code></p>)}</div>
    <textarea spellCheck="false" aria-label="JavaScript code" value={code} onChange={e => { setCode(e.target.value); save("code" + day, e.target.value); }} />
    <button className="button button-light" onClick={submit}>Run code</button>
    <button className="button button-light" onClick={() => setHint(h => !h)}>{hint ? "Hide hint" : "Need a hint?"}</button>
    {hint && <p className="hint">💡 {c.hint}</p>}
    <p role="status">{msg}</p>
  </>;
}

export function useProgress() {
  const [solved, setSolved] = useState(() => load("solved", {}));
  const solve = d => setSolved(s => { const n = { ...s, [d]: s[d] || new Date().toDateString() }; save("solved", n); return n; });
  return [solved, solve];
}

export function Tree({ solved, onPick }) {
  let d = 0;
  return <svg className="big-tree" viewBox="0 0 360 456" aria-label="Challenge tree">
    <defs>
      <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3fb274" /><stop offset="1" stopColor="#0c472d" /></linearGradient>
      <radialGradient id="halo"><stop stopColor="#ffe58a" stopOpacity=".9" /><stop offset="1" stopColor="#ffe58a" stopOpacity="0" /></radialGradient>
      <radialGradient id="gloss" cx=".32" cy=".28"><stop stopColor="#fff" stopOpacity=".8" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".35" /></radialGradient>
    </defs>
    <ellipse cx="180" cy="437" rx="170" ry="15" fill="#e4f5ee" />
    <path fill="#7a4a2b" d="M158 385h44l5 50h-54z" />
    {[[240,395,168,8],[165,310,137,7],[95,225,105,6],[38,145,72,4]].map(([a, b, w, n]) => {
      const tips = Array.from({ length: n }, (_, i) => `Q${180 + w - 2 * w / n * (i + .5)} ${b - 16} ${180 + w - 2 * w / n * (i + 1)} ${b}`).join("");
      return <g key={a}><path fill="url(#leaf)" d={`M180 ${a}Q${180 + w * .45} ${a + (b - a) * .6} ${180 + w} ${b}${tips}Q${180 - w * .45} ${a + (b - a) * .6} 180 ${a}Z`} /><path className="frost" d={`M${180 + w} ${b}${tips}`} /></g>;
    })}
    {["M137 116Q180 152 224 118", "M106 188Q180 250 258 186", "M80 272Q180 345 282 266", "M42 362Q180 420 318 354"].map(p => <g key={p}><path className="ribbon" d={p} /><path className="lamps" d={p} /><path className="lamps alt" d={p} /></g>)}
    <circle className="halo" cx="180" cy="34" r="36" fill="url(#halo)" />
    <path className={"star" + (Object.keys(solved).length >= 25 ? " full" : "")} d="m180 8 8 17 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2Z" />
    {[[80,1,0],[122,2,44],[166,3,30],[212,4,34],[260,4,34],[308,5,36],[356,6,40]].map(([y, n, gap]) => Array.from({ length: n }, (_, j) => {
      const day = ++d, x = 180 + (j - (n - 1) / 2) * gap;
      const state = solved[day] ? "lit" : day <= openUpTo ? "ready" : "locked";
      return <g key={day} className={"bulb " + state} style={{ "--c": ["#ff5661","#ffd35a","#6cc8ff","#c6f36b"][day % 4] }} role="button" tabIndex="0" aria-label={`Day ${day}, ${state}`}
        onClick={() => state !== "locked" && onPick(day)} onKeyDown={e => e.key === "Enter" && state !== "locked" && onPick(day)}>
        <rect className="cap" x={x - 4} y={y - 17} width="8" height="6" rx="1.5" /><circle cx={x} cy={y} r="12.5" /><circle className="gloss" cx={x} cy={y} r="12.5" /><text x={x} y={y + 4}>{day}</text></g>;
    }))}
  </svg>;
}

export function ChallengeModal({ day, solved, onSolve, onClose }) {
  return day ? <Modal onClose={onClose}><Challenge key={day} day={day} solved={solved[day]} onSolve={onSolve} /></Modal> : null;
}

const quizzes = {
  sprint: ["Santa’s Code Sprint", [["Time complexity of binary search?", ["O(n)","O(log n)","O(1)"], 1], ["Last in, first out?", ["Queue","Stack","Heap"], 1], ["typeof null in JavaScript?", ["object","null","undefined"], 0]]],
  bug: ["Secret Santa Debugging", [["1 let sum=0\n2 for(let i=0;i<=a.length;i++)\n3   sum+=a[i]", ["Line 1","Line 2","Line 3"], 1], ["1 let n=5, f=0\n2 while(n>1)\n3   f*=n--", ["Line 1","Line 2","Line 3"], 0]]]
};
function Quiz({ id }) {
  const [title, list] = quizzes[id];
  const [i, setI] = useState(0), [score, setScore] = useState(0), [left, setLeft] = useState(45);
  const over = i >= list.length || left <= 0;
  useEffect(() => { if (over) return; const t = setTimeout(() => setLeft(left - 1), 1000); return () => clearTimeout(t); }, [left, over]);
  useEffect(() => { if (over && score === list.length) party(); }, [over]);
  if (over) return <><h3>{title}</h3><p>You scored {score} of {list.length}.</p></>;
  const [q, options, a] = list[i];
  return <><h3>{title}</h3><p>⏱ {left}s</p><pre>{q}</pre>{options.map((o, j) => <button className="button button-light" key={o} onClick={() => { setScore(score + (j === a)); setI(i + 1); }}>{o}</button>)}</>;
}

export function Arcade() {
  const [game, setGame] = useState(null), [idea, setIdea] = useState(""), [taps, setTaps] = useState(0);
  const ideas = ["a Secret Santa matcher","a study streak tracker","a campus lost-and-found","a quiz bot","a holiday playlist voter"];
  const gifts = ["🍪 Try a tiny input by hand first.","🦌 Why mix up Halloween and Christmas? Oct 31 = Dec 25.","⛄ Solve one problem without searching.","⭐ Explain a concept to a friend today."];
  return <section className="arcade section-pad" id="arcade"><div className="section-container">
    <span className="eyebrow">PLAY NOW</span><h2>The holiday arcade.</h2>
    <div className="arcade-grid">
      <button onClick={() => setGame("sprint")}><b>🎅</b><strong>Code Sprint</strong><span>Beat the 45 second clock.</span></button>
      <button onClick={() => setGame("bug")}><b>🐞</b><strong>Bug Hunt</strong><span>Find the broken line.</span></button>
      <button onClick={() => setIdea(ideas[Math.random() * ideas.length | 0])}><b>🛠️</b><strong>Idea Spinner</strong><span>{idea ? "Build " + idea : "Tap for a project idea."}</span></button>
      <button onClick={() => setTaps(Math.min(3, taps + 1))}><b key={taps} className="shake">🎁</b><strong>Daily Gift</strong><span>{taps < 3 ? `Tap ${3 - taps} more times.` : gifts[now.getDate() % gifts.length]}</span></button>
    </div>
    {game && <Modal onClose={() => setGame(null)}><Quiz id={game} /></Modal>}
  </div></section>;
}

export const today = openUpTo;
export function Countdown() {
  const [t, setT] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setT(Date.now()), 1000); return () => clearInterval(id); }, []);
  const left = Math.max(0, Date.parse(`${new Date(t - 864e5 + 198e5).getUTCFullYear() + (new Date(t - 864e5 + 198e5).getUTCMonth() === 11 && new Date(t - 864e5 + 198e5).getUTCDate() >= 25 ? 1 : 0)}-12-25T00:00:00+05:30`) - t);
  return <section className="countdown" aria-label="Countdown to Christmas"><h2>{left ? "Christmas is coming" : "Merry Christmas!"}</h2>
    <div className="count-row">{[["days", 864e5, 1e9], ["hrs", 36e5, 24], ["min", 6e4, 60], ["sec", 1e3, 60]].map(([l, u, m]) => <span key={l}><b>{Math.floor(left / u) % m}</b>{l}</span>)}</div></section>;
}
