import React from "react";
import { useEffect, useMemo, useRef, useState } from 'react';
import { CODE_SPRINT, DEBUG_QUIZ, PROJECT_IDEAS } from '../data/quizzes.js';

function shuffleOptions(questions) {
  return questions.map((q) => {
    const indices = q.options.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return {
      ...q,
      options: indices.map((idx) => q.options[idx]),
      answer: indices.indexOf(q.answer),
    };
  });
}

function Quiz({ config }) {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState(() => shuffleOptions(config.questions));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(config.durationSeconds);
  const [done, setDone] = useState(false);
  const [calculating, setCalculating] = useState(false);
  const timerRef = useRef(null);
  const advanceRef = useRef(null);

  useEffect(() => {
    if (!started || done || calculating) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setDone(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [started, done, calculating]);

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (advanceRef.current) clearTimeout(advanceRef.current);
    },
    []
  );

  const score = useMemo(
    () => answers.reduce((s, a, i) => s + (a === questions[i].answer ? 1 : 0), 0),
    [answers, questions]
  );

  const q = questions[index];

  const goNext = (pickValue) => {
    setAnswers((a) => [...a, pickValue]);
    setPicked(null);
    setRevealed(false);
    if (index + 1 >= questions.length) {
      setCalculating(true);
      setTimeout(() => {
        setCalculating(false);
        setDone(true);
      }, 400);
    } else {
      setIndex(index + 1);
    }
  };

  const pick = (i) => {
    if (revealed) return;
    setPicked(i);
    setRevealed(true);
    if (i === q.answer) {
      advanceRef.current = setTimeout(() => goNext(i), 700);
    }
  };

  const next = () => {
    if (advanceRef.current) {
      clearTimeout(advanceRef.current);
      advanceRef.current = null;
    }
    goNext(picked);
  };

  const startQuiz = () => {
    setQuestions(shuffleOptions(config.questions));
    setIndex(0);
    setAnswers([]);
    setPicked(null);
    setRevealed(false);
    setTimeLeft(config.durationSeconds);
    setDone(false);
    setCalculating(false);
    setStarted(true);
  };

  const restart = () => {
    clearInterval(timerRef.current);
    if (advanceRef.current) clearTimeout(advanceRef.current);
    setStarted(false);
    setIndex(0);
    setAnswers([]);
    setPicked(null);
    setRevealed(false);
    setTimeLeft(config.durationSeconds);
    setDone(false);
    setCalculating(false);
    setQuestions(shuffleOptions(config.questions));
  };

  if (!started) {
    return (
      <div className="quiz">
        <h3>{config.title}</h3>
        <p className="card__text">{config.description}</p>
        <ul className="bullet-list">
          <li>{config.questions.length} questions</li>
          <li>{config.durationSeconds} seconds total</li>
          <li>Instant feedback after each answer</li>
        </ul>
        <button type="button" className="btn btn--primary" onClick={startQuiz}>
          Start
        </button>
      </div>
    );
  }

  if (calculating) {
    return (
      <div className="quiz quiz--calculating">
        <p>Calculating your score…</p>
      </div>
    );
  }

  if (done) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz">
        <h3>{config.title}</h3>
        <div className="quiz__result">
          <span className="quiz__score">
            {score} / {questions.length}
          </span>
          <span className="quiz__percent">{percent}%</span>
        </div>
        <p className="card__text">
          {percent === 100
            ? 'Perfect score. Festive and flawless.'
            : percent >= 60
            ? 'Solid run. Review the explanations below and try again.'
            : 'Good start. Read the explanations and give it another go.'}
        </p>

        <ol className="quiz__review">
          {questions.map((qq, i) => (
            <li key={i} className={answers[i] === qq.answer ? 'ok' : 'bad'}>
              <p className="quiz__q">{qq.q}</p>
              {qq.code && <pre className="quiz__code">{qq.code}</pre>}
              <p className="quiz__ans">
                Correct: <strong>{qq.options[qq.answer]}</strong>
                {answers[i] !== qq.answer && (
                  <>
                    {' '}· Your answer:{' '}
                    <em>{answers[i] === undefined ? '—' : qq.options[answers[i]]}</em>
                  </>
                )}
              </p>
              <p className="quiz__why">{qq.explanation}</p>
            </li>
          ))}
        </ol>

        <button type="button" className="btn btn--primary" onClick={restart}>
          Try again
        </button>
      </div>
    );
  }

  const correctSoFar = answers.filter((a, i) => a === questions[i].answer).length;
  const timePercent = (timeLeft / config.durationSeconds) * 100;

  return (
    <div className="quiz">
      <div className="quiz__bar">
        <div className="quiz__dots" aria-hidden="true">
          {questions.map((_, i) => {
            const ans = answers[i];
            let cls = 'qdot';
            if (ans !== undefined) {
              cls += ans === questions[i].answer ? ' qdot--correct' : ' qdot--wrong';
            }
            if (i === index) cls += ' qdot--current';
            return <span key={i} className={cls} />;
          })}
        </div>
        <span className={`quiz__timer ${timeLeft <= 15 ? 'is-low' : ''}`}>
          {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:
          {String(timeLeft % 60).padStart(2, '0')}
        </span>
      </div>

      <div className="quiz__timebar">
        <div
          className={`quiz__timebar-fill ${timeLeft <= 15 ? 'is-low' : ''}`}
          style={{ width: `${timePercent}%` }}
        />
      </div>

      <div className="quiz__meta">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        {index > 0 && (
          <span>
            Score: {correctSoFar} / {index}
          </span>
        )}
      </div>

      <p className="quiz__q">{q.q}</p>
      {q.code && <pre className="quiz__code">{q.code}</pre>}

      <div className="quiz__options">
        {q.options.map((opt, i) => {
          let cls = '';
          if (revealed) {
            if (i === q.answer) cls = 'is-right';
            else if (i === picked) cls = 'is-wrong';
          }
          return (
            <button
              key={i}
              type="button"
              className={`option ${cls}`}
              onClick={() => pick(i)}
              disabled={revealed}
            >
              <span className="option__key">{String.fromCharCode(65 + i)}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className="quiz__feedback">
          <p>
            {picked === q.answer ? '✓ Correct.' : '✕ Not quite.'} {q.explanation}
          </p>
          {picked === q.answer ? (
            <p className="quiz__auto-advance">Advancing…</p>
          ) : (
            <button type="button" className="btn btn--primary" onClick={next}>
              {index + 1 >= questions.length ? 'See results' : 'Next question'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function IdeaSpinner() {
  const [spinning, setSpinning] = useState(false);
  const [idea, setIdea] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [rotation, setRotation] = useState(0);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setIdea(null);
    const target = Math.floor(Math.random() * PROJECT_IDEAS.length);
    const turns = 4 + Math.floor(Math.random() * 3);
    setRotation((r) => r + turns * 360 + target * (360 / PROJECT_IDEAS.length));
    timerRef.current = setTimeout(() => {
      setIdea(PROJECT_IDEAS[target]);
      setSpinning(false);
    }, 1500);
  };

  const toggleFav = () => {
    if (!idea) return;
    setFavorites((f) =>
      f.some((x) => x.title === idea.title)
        ? f.filter((x) => x.title !== idea.title)
        : [...f, idea]
    );
  };

  const isFav = idea && favorites.some((x) => x.title === idea.title);

  return (
    <div className="spinner">
      <div className="spinner__wheel-wrap">
        <div
          className="spinner__wheel"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? 'transform 1.5s cubic-bezier(.2,.8,.2,1)' : 'none',
          }}
          aria-hidden="true"
        >
          {PROJECT_IDEAS.map((p, i) => (
            <span
              key={p.title}
              className="spinner__slice"
              style={{ transform: `rotate(${(360 / PROJECT_IDEAS.length) * i}deg)` }}
            >
              {p.title.split(' ')[0]}
            </span>
          ))}
        </div>
        <div className="spinner__needle" aria-hidden="true" />
      </div>

      <button type="button" className="btn btn--primary" onClick={spin} disabled={spinning}>
        {spinning ? 'Spinning…' : 'Spin for a project idea'}
      </button>

      {idea && (
        <article className="idea-card">
          <h4>{idea.title}</h4>
          <p className="card__text">{idea.description}</p>
          <dl className="idea-card__meta">
            <div>
              <dt>Difficulty</dt>
              <dd>{idea.difficulty}</dd>
            </div>
            <div>
              <dt>Suggested stack</dt>
              <dd>{idea.stack.join(', ')}</dd>
            </div>
            <div>
              <dt>Team size</dt>
              <dd>{idea.teamSize}</dd>
            </div>
          </dl>
          <button type="button" className="btn btn--ghost btn--sm" onClick={toggleFav}>
            {isFav ? '★ Saved' : '☆ Save favourite'}
          </button>
        </article>
      )}

      {favorites.length > 0 && (
        <div className="favorites">
          <h4>Saved ideas</h4>
          <ul>
            {favorites.map((f) => (
              <li key={f.title}>
                <strong>{f.title}</strong> — {f.difficulty}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const TABS = [
  { id: 'sprint', label: "Santa's Code Sprint", icon: '🎅' },
  { id: 'debug', label: 'Secret Santa Debugging', icon: '🐞' },
  { id: 'build', label: 'Winter Build Night', icon: '🌙' },
];

export default function Games() {
  const [tab, setTab] = useState('sprint');

  return (
    <div className="games">
      <div className="tabs" role="tablist" aria-label="Christmas games">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            id={`tab-${t.id}`}
            className={`tab ${tab === t.id ? 'is-on' : ''}`}
            onClick={() => setTab(t.id)}
          >
            <span aria-hidden="true">{t.icon}</span> {t.label}
          </button>
        ))}
      </div>

      <div
        className="games__panel"
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
      >
        {tab === 'sprint' && <Quiz key="sprint" config={CODE_SPRINT} />}
        {tab === 'debug' && <Quiz key="debug" config={DEBUG_QUIZ} />}
        {tab === 'build' && <IdeaSpinner />}
      </div>
    </div>
  );
}