'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AudioLines,
  BookOpen,
  ChevronRight,
  CircleHelp,
  Compass,
  Cpu,
  Headphones,
  Home,
  LayoutDashboard,
  Mic,
  Moon,
  Play,
  Plus,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Square,
  Sun,
  Wallet,
  X,
} from 'lucide-react';

const tabs = ['Today', 'Faith', 'Projects', 'Home & Money'] as const;
type Tab = (typeof tabs)[number];
const content: Record<Tab, { eyebrow: string; title: string; body: string; action: string }> = {
  Today: {
    eyebrow: 'YOUR MORNING, WITH INTENTION',
    title: 'A clear head. A purposeful day.',
    body: 'Make a little room for what matters. Begin with a moment of faith, then choose one meaningful next step.',
    action: 'Begin morning briefing',
  },
  Faith: {
    eyebrow: 'SPACE TO BE STILL',
    title: 'Be present before being productive.',
    body: 'Today’s sample reading is James 1:19–25. Consider what listening with patience could look like at home today.',
    action: 'Read devotional',
  },
  Projects: {
    eyebrow: 'ONE MEANINGFUL NEXT STEP',
    title: 'Keep the important things moving.',
    body: 'A place to pick up where you left off. These example projects show how JARVIS will surface progress, decisions, and the next useful action.',
    action: 'Review project focus',
  },
  'Home & Money': {
    eyebrow: 'CARE FOR WHAT YOU’VE BEEN GIVEN',
    title: 'Fewer loose ends. More peace of mind.',
    body: 'Bring household responsibilities and financial reviews into one calm view. No accounts are connected; the items below are examples.',
    action: 'Review open loops',
  },
};
const replies: Record<Tab, string> = {
  Today:
    'Good morning, Peter. This is a sample briefing. Begin with James chapter one, verses nineteen through twenty-five. Then choose one useful step for JARVIS: decide what belongs in your morning view. Your accounts and Everstead history are not connected yet.',
  Faith:
    'Today’s sample devotional reflects on James 1:19–25. Listening comes before responding. Where could you make room to listen patiently today? You might pray: Father, help me slow down, listen carefully, and put what I learn into practice. Amen.',
  Projects:
    'In this example, your JARVIS prototype is ready for review. The next step is to choose a voice and decide which personal information source to connect first. This is a sample project status, not a live GitHub report.',
  'Home & Money':
    'This is a sample household review. Choose one open item, identify the next action, and give it a place in your week. Financial accounts are not connected, so I cannot report balances or spending trends yet.',
};
export default function JarvisDashboard() {
  const [tab, setTab] = useState<Tab>('Today');
  const [clock, setClock] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('Good morning, Peter. Ready when you are.');
  const [input, setInput] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [settings, setSettings] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voice, setVoice] = useState('');
  const [sound, setSound] = useState(false);
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState('');
  const [ready, setReady] = useState(false);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'America/Phoenix',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
      setDate(
        new Date().toLocaleDateString('en-US', {
          timeZone: 'America/Phoenix',
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        })
      );
    };
    tick();
    const timer = setInterval(tick, 1000);
    try {
      setNotes(localStorage.getItem('jarvis-prototype-notes') || '');
    } catch {}
    setReady(true);
    const load = () => {
      if ('speechSynthesis' in window)
        setVoices(window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en')));
    };
    load();
    if ('speechSynthesis' in window) window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => {
      clearInterval(timer);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.removeEventListener('voiceschanged', load);
        window.speechSynthesis.cancel();
      }
    };
  }, []);
  function stop() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }
  function speak(text: string) {
    setMessage(text);
    stop();
    if (!sound) return;
    if (!('speechSynthesis' in window)) {
      setMessage(text + ' Speech playback is unavailable in this browser.');
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.voice =
      voices.find((v) => v.name === voice) || voices.find((v) => v.lang === 'en-GB') || null;
    u.rate = 0.94;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utterance.current = u;
    window.speechSynthesis.speak(u);
  }
  function ask(text: string) {
    if (!text.trim()) return;
    const q = text.toLowerCase();
    const target: Tab = /pray|faith|bible|devotion/.test(q)
      ? 'Faith'
      : /project|novel/.test(q)
        ? 'Projects'
        : /money|home|spend|financ/.test(q)
          ? 'Home & Money'
          : 'Today';
    setTab(target);
    setInput('');
    speak(
      /brief|morning|pray|faith|bible|devotion|project|novel|money|home|spend|financ/.test(q)
        ? replies[target]
        : 'This preview recognizes briefing, devotional, projects, and home or money requests. Free-form AI conversation will be available after we connect the voice and reasoning services.'
    );
  }
  useEffect(() => {
    if (!settings) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettings(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [settings]);
  const c = content[tab];
  return (
    <div className="jarvis-shell">
      <aside className="rail">
        <Link href="/" className="brand" aria-label="JARVIS home">
          <Cpu size={25} />
        </Link>
        <div className="rail-nav">
          {tabs.map((t, i) => {
            const Icon = [LayoutDashboard, BookOpen, Compass, Wallet][i];
            return (
              <button
                key={t}
                title={t}
                aria-label={t}
                aria-pressed={tab === t}
                className={tab === t ? 'selected' : ''}
                onClick={() => setTab(t)}
              >
                <Icon size={22} />
              </button>
            );
          })}
        </div>
        <button title="Settings" aria-label="Settings" onClick={() => setSettings(true)}>
          <Settings2 size={22} />
        </button>
        <div className="avatar">PW</div>
      </aside>
      <main className="workspace">
        <header className="topbar">
          <div className="wordmark">
            J.A.R.V.I.S.<span>PERSONAL COMMAND CENTER</span>
          </div>
          <div className="top-status">
            <span className="prototype">PROTOTYPE · SAMPLE DATA</span>
            <button aria-label="Open settings" onClick={() => setSettings(true)}>
              <Settings2 size={18} />
            </button>
          </div>
        </header>
        <div className="datebar">
          <span>
            <Sun size={16} />
            {date || 'Your morning briefing'}
          </span>
          <span>
            PHOENIX, AZ <b>{clock || '--:--'}</b>
          </span>
        </div>
        <section className="intro">
          <div>
            <div className="eyebrow">WELCOME BACK, PETER</div>
            <h1>
              {tab === 'Today'
                ? 'Make room for what matters.'
                : tab === 'Faith'
                  ? 'A moment of stillness.'
                  : tab === 'Projects'
                    ? 'Progress with purpose.'
                    : 'A home well cared for.'}
            </h1>
            <p>Your day, thoughtfully brought together.</p>
          </div>
          <button
            className="quiet"
            onClick={() =>
              speak(
                'Everstead remains your habit tracker. JARVIS prepares information and next steps. No habits or completion history have been synced in this prototype.'
              )
            }
          >
            <ShieldCheck size={17} /> Everstead companion
          </button>
        </section>
        <nav className="tabs" aria-label="Dashboard sections">
          {tabs.map((t) => (
            <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </nav>
        <div className="dashboard-grid">
          <section className="hero card">
            <div className="hero-copy">
              <div className="eyebrow">{c.eyebrow}</div>
              <h2>{c.title}</h2>
              <p>{c.body}</p>
              <button className="primary" onClick={() => speak(replies[tab])}>
                <Play size={16} fill="currentColor" />
                {c.action}
              </button>
              <div className="hero-foot">
                <Headphones size={15} />
                {sound ? 'Browser voice enabled' : 'Read or listen · about 1 minute'}
              </div>
            </div>
            <div
              className={'reactor-wrap ' + (speaking ? 'is-speaking' : '')}
              aria-label={speaking ? 'JARVIS speaking' : 'JARVIS standing by'}
            >
              <div className="reactor-grid" />
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="core">
                <AudioLines size={64} strokeWidth={1} />
              </div>
              <span className="reactor-label">{speaking ? 'SPEAKING' : 'STANDING BY'}</span>
              <span className="reactor-meta">JARVIS / PERSONAL SYSTEM</span>
            </div>
          </section>
          <section className="focus card">
            <div className="card-top">
              <span>
                <Sparkles size={17} /> TODAY’S INTENTION
              </span>
              <span className="sample">EXAMPLE</span>
            </div>
            <h3>
              Presence before
              <br />
              productivity.
            </h3>
            <p>
              One moment of patience.
              <br />
              One meaningful step forward.
              <br />
              One less thing left open.
            </p>
            <div className="focus-bottom">
              <span className="tiny-line" /> Small actions. A fuller life.
            </div>
          </section>
          <section className="card module">
            <div className="card-top">
              <span>
                <BookOpen size={18} /> FAITH
              </span>
              <span className="sample">SAMPLE READING</span>
            </div>
            <div className="module-kicker">LISTEN FIRST</div>
            <h3>
              Quick to hear.
              <br />
              Slow to speak.
            </h3>
            <p>James 1:19–25</p>
            <div className="reflection">
              Where could listening change the way you respond today?
            </div>
            <button
              className="text-button"
              onClick={() => {
                setTab('Faith');
                speak(replies.Faith);
              }}
            >
              Open devotional <ChevronRight size={16} />
            </button>
          </section>
          <section className="card module">
            <div className="card-top">
              <span>
                <Compass size={18} /> PROJECT FOCUS
              </span>
              <span className="sample">EXAMPLE</span>
            </div>
            <div className="project-row">
              <span className="project-icon">
                <Cpu size={22} />
              </span>
              <div>
                <h4>JARVIS</h4>
                <p>Your personal command center</p>
              </div>
            </div>
            <div className="phase">
              <span>Design & prototype</span>
              <span>PHASE 01</span>
            </div>
            <div className="phase-track">
              <i />
            </div>
            <div className="next-step">
              <span>NEXT USEFUL STEP</span>
              <p>Choose what belongs in your morning briefing.</p>
            </div>
            <button
              className="text-button"
              onClick={() => {
                setTab('Projects');
                speak(replies.Projects);
              }}
            >
              Review project <ChevronRight size={16} />
            </button>
          </section>
          <section className="card module">
            <div className="card-top">
              <span>
                <Home size={18} /> HOME & MONEY
              </span>
              <span className="sample">EXAMPLES</span>
            </div>
            <div className="loop">
              <span className="loop-icon">
                <Wallet size={18} />
              </span>
              <div>
                <h4>Weekly spending review</h4>
                <p>Connect a source to see real trends</p>
              </div>
            </div>
            <div className="loop">
              <span className="loop-icon amber">
                <Home size={18} />
              </span>
              <div>
                <h4>One household open loop</h4>
                <p>Choose an item to own this week</p>
              </div>
            </div>
            <div className="connection-note">
              <span /> No financial accounts connected
            </div>
            <button
              className="text-button"
              onClick={() => {
                setTab('Home & Money');
                speak(replies['Home & Money']);
              }}
            >
              Open household review <ChevronRight size={16} />
            </button>
          </section>
        </div>
        <section className="lower-row">
          <div className="note-card">
            <div>
              <Plus size={19} />
              <label htmlFor="note">A thought worth keeping</label>
              <span>Saved only in this browser</span>
            </div>
            <textarea
              id="note"
              placeholder="Something to pray about, follow up on, or come back to…"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSaved('');
              }}
            />
            <button
              disabled={!ready}
              onClick={() => {
                try {
                  localStorage.setItem('jarvis-prototype-notes', notes);
                  setSaved('Saved in this browser');
                } catch {
                  setSaved('Could not save. Browser storage is unavailable.');
                }
              }}
            >
              Save note
            </button>
            <small role="status">{saved}</small>
          </div>
          <div className="evening">
            <Moon size={20} />
            <h4>Leave room for life.</h4>
            <p>
              JARVIS prepares the next step.
              <br />
              Everstead celebrates the action.
            </p>
          </div>
        </section>
        <section className="console card">
          <div className="console-heading">
            <span>
              <Activity size={16} /> JARVIS CONSOLE
            </span>
            <button
              onClick={() => {
                stop();
                setSound(!sound);
              }}
            >
              {sound ? 'Voice on' : 'Voice off'}
            </button>
          </div>
          <p role="status">{message}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <button
              type="button"
              className="mic"
              aria-label={speaking ? 'Stop speaking' : 'Voice setup'}
              onClick={() => (speaking ? stop() : setSettings(true))}
            >
              {speaking ? <Square size={18} /> : <Mic size={18} />}
            </button>
            <input
              aria-label="Ask JARVIS"
              placeholder="Try ‘Start my briefing’ or ‘Open my devotional’"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim()}>
              <Send size={18} />
            </button>
          </form>
          <small>Guided demo responses · Live AI and microphone input are not connected</small>
        </section>
        <footer>
          <span>
            <ShieldCheck size={14} /> YOUR SPACE. YOUR PACE.
          </span>
          <span>Built on LiveKit · Sample prototype</span>
          <button onClick={() => setSettings(true)}>
            <CircleHelp size={15} /> About this preview
          </button>
        </footer>
      </main>
      {settings && (
        <div className="modal-backdrop" onClick={() => setSettings(false)}>
          <section
            className="settings card"
            role="dialog"
            aria-modal="true"
            aria-label="Voice and preview settings"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              aria-label="Close settings"
              onClick={() => setSettings(false)}
              autoFocus
            >
              <X />
            </button>
            <div className="eyebrow">MAKE IT YOURS</div>
            <h2>Voice & experience</h2>
            <p>
              This prototype uses your browser’s available speech voices for playback. It does not
              record your microphone or connect to an AI service.
            </p>
            <label htmlFor="voice">Preview voice</label>
            <select id="voice" value={voice} onChange={(e) => setVoice(e.target.value)}>
              <option value="">Automatic · prefer British English</option>
              {voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <label className="toggle">
              <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} />{' '}
              Enable browser speech playback
            </label>
            <button
              className="primary"
              onClick={() =>
                speak('Good morning, Peter. A clear head. A purposeful day. Shall we begin?')
              }
            >
              Preview greeting
            </button>
            <p className="settings-note">
              Enable playback before previewing. Voice availability depends on your device. LiveKit
              voice conversation will be connected after credentials and a usage budget are
              configured.
            </p>
            <button className="quiet" onClick={stop}>
              Stop playback
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
