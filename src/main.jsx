
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from 'framer-motion';

import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Atom,
  Cpu,
  GraduationCap,
  HeartPulse,
  Wallet,
  RadioTower,
  Menu,
  X,
  Sparkles,
  Layers3,
  Zap,
  ChevronDown,
  MapPin,
  Globe2,
  BrainCircuit
} from 'lucide-react';

import './styles.css';

// ==========================================
// NEXORA 2027 — FIVE OFFICIAL TRACKS
// ==========================================

const tracks = [
  {
    n: '01',
    title: 'EdTech',
    desc: 'Technology-driven learning, educational accessibility and smarter teaching experiences.',
    Icon: GraduationCap,
    tag: 'FUTURE OF LEARNING'
  },
  {
    n: '02',
    title: 'Healthcare',
    desc: 'Healthcare delivery, patient support and innovative medical solutions.',
    Icon: HeartPulse,
    tag: 'HUMANITY'
  },
  {
    n: '03',
    title: 'FinTech',
    desc: 'Financial services, secure payments, fraud detection and financial inclusion.',
    Icon: Wallet,
    tag: 'FINANCIAL INNOVATION'
  },
  {
    n: '04',
    title: 'IoT',
    desc: 'Connected devices, intelligent sensors, embedded systems and smart environments.',
    Icon: RadioTower,
    tag: 'CONNECTED FUTURE'
  },
  {
    n: '05',
    title: 'VLSI Design & Semiconductor Technologies',
    desc: 'Semiconductor design, chip architecture, verification and hardware innovation.',
    Icon: Cpu,
    tag: 'NEXT SILICON'
  }
];

const domains = [
  {
    id: 'edtech',
    label: 'EDTECH',
    icon: GraduationCap,
    detail: 'Reimagining learning through intelligent and accessible education.',
    className: 'node-edtech',
  },
  {
    id: 'healthcare',
    label: 'HEALTHCARE',
    icon: HeartPulse,
    detail: 'Building smarter solutions for healthcare and well-being.',
    className: 'node-health',
  },
  {
    id: 'fintech',
    label: 'FINTECH',
    icon: Wallet,
    detail: 'Creating secure, intelligent and efficient financial systems.',
    className: 'node-fintech',
  },
  {
    id: 'iot',
    label: 'IoT',
    icon: RadioTower,
    detail: 'Connecting devices, data and the physical world.',
    className: 'node-iot',
  },
  {
    id: 'vlsi',
    label: 'VLSI',
    icon: Cpu,
    detail: 'Innovating at the heart of semiconductor technology.',
    className: 'node-vlsi',
  },
]
// ==========================================
// ANIMATION SETTINGS
// ==========================================

const fade = {
  hidden: {
    opacity: 0,
    y: 22
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

// ==========================================
// MAIN APP
// ==========================================

function App() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeDomain, setActiveDomain] = useState(null);
  const [activeTimeline, setActiveTimeline] = useState(null);
  const [cursor, setCursor] = useState({ x: -500, y: -500 })

  // Close the compact navigation when returning to the desktop layout.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenu(false);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const reduce = useReducedMotion();

  // Lightweight scroll progress
  const { scrollYProgress } = useScroll();

  const handleMouseMove = (e) => {
    setCursor({ x: e.clientX, y: e.clientY })
  }

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Respect reduced-motion preferences
  const reveal = reduce
    ? {}
    : {
        initial: 'hidden',
        whileInView: 'show',
        viewport: {
          once: true,
          amount: 0.15
        },
        variants: fade
      };

  // Navigation
  const nav = [
    ['About', 'about'],
    ['Tracks', 'tracks'],
    ['Format', 'format'],
    ['Timeline', 'timeline'],
    ['Committee', 'team'],
    ['FAQ', 'faq'],
    ['Contact', 'contact'],
  ];

  const go = (id) => {
    setMenu(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth'
    });
  };

  // ========================================
  // FAQ DATA
  // ========================================

  const faqs = [
    [
      'What is NEXORA Hackathon 2027?',
      'NEXORA is an interdisciplinary innovation and problem-solving hackathon hosted at BVRIT by the Special Lab of AI/ML, Department of ECE.'
    ],
    [
      'What are the available tracks?',
      'The five tracks are EdTech, Healthcare, FinTech, IoT, and VLSI Design & Semiconductor Technologies. AI/ML is a cross-cutting technology that can be applied across these domains. It is not a separate competition track.'
    ],
    [
      'How does the competition work?',
      'Round 1 is online: submit your idea by January 27, followed by online reviews on January 29–30. Shortlisted teams are announced on February 1. Round 2 is the offline hackathon at BVRIT on February 12–13.'
    ],
    [
      'What are the important dates?',
      'Idea submission closes on January 27, 2027. Round 1 online reviews take place on January 29–30. Shortlisted teams are announced on February 1, and Round 2 registration closes on February 6. The offline hackathon takes place on February 12–13, 2027.'
    ],
    [
      'Is there a registration fee?',
      'Registration for Round 1 (Online Screening) is completely free. Shortlisted teams qualifying for Round 2 (Offline Hackathon) must pay ₹999 per team.'
    ],
    [
      'Where do I register?',
      'Register through the official NEXORA page on Unstop. Click the Register on Unstop button in the registration section of this website to access the registration page.'
    ],
    [
      'What about eligibility and team size?',
      'Eligibility requirements and team-size limits will be announced by the organisers. Please check this page for confirmed updates.'
    ],
    [
      'Can we use AI/ML in our projects?',
      'AI/ML can be used as an enabling technology across the five domains. Participants can explore suitable technologies and approaches for their chosen problem.'
    ]
  ];

  // ========================================
  // PAGE
  // ========================================

  return (
    <div className="site-shell" onMouseMove={handleMouseMove}>
      <div
        className="cursor-glow"
        style={{
          transform: `translate3d(${cursor.x - 180}px, ${cursor.y - 180}px, 0)`,
        }}
      />

      {/* SCROLL PROGRESS */}

      <motion.div
        className="scroll-progress"
        style={{ scaleX: smoothProgress }}
      />

      {/* BACKGROUND */}

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />

      {/* NAVIGATION */}

      <header className="nav-wrap">

        <nav className="nav glass">

          <a
            className="brand"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go('top');
            }}
          >
            <span className="brand-mark">
              <Atom size={21} />
            </span>

            <span>
              NEXORA
              <small>HACKATHON 2027</small>
            </span>
          </a>

          <div className="nav-links">
            {nav.map(([label, id]) => (
              <button
                key={id}
                onClick={() => go(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <a
            className="nav-cta"
            href="#register"
            onClick={(e) => {
              e.preventDefault();
              go('register');
            }}
          >
            Register
            <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>

        </nav>

        {menu && (
          <div className="mobile-menu glass">
            {nav.map(([label, id]) => (
              <button
                key={id}
                onClick={() => go(id)}
              >
                {label}
              </button>
            ))}

            <button onClick={() => go('register')}>
              Register now ↗
            </button>
          </div>
        )}

      </header>

      <main id="top">

        {/* =================================
            HERO SECTION
        ================================= */}

        <section className="hero section-pad">

          <div className="hero-copy">

            <motion.div
              className="eyebrow"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="live-dot" />

              BVRIT · SPECIAL LAB OF AI / ML

              <span className="eyebrow-line" />
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
            >
              WHERE IDEAS
              <br />
              <em>CONVERGE.</em>
            </motion.h1>

            <motion.p
              className="hero-sub"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              An interdisciplinary innovation hackathon
              <br className="desktop-break" />
              at the crossroads of technology.
            </motion.p>

            <div className="hero-date-chip" aria-label="Offline hackathon dates: February 12 to 13, 2027">
              <span className="hero-date-dot" />
              <span>12–13 FEBRUARY 2027</span>
              <i />
              <small>BVRIT · HYDERABAD</small>
            </div>

            <motion.div
              className="hero-actions"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >

              <a
                className="btn-primary"
                href="#register"
                onClick={(e) => {
                  e.preventDefault();
                  go('register');
                }}
              >
                Explore NEXORA
                <ArrowUpRight size={17} />
              </a>

              <a
                className="btn-ghost"
                href="#tracks"
                onClick={(e) => {
                  e.preventDefault();
                  go('tracks');
                }}
              >
                Discover the tracks
                <ArrowDownRight size={16} />
              </a>

              <a
                className="btn-calendar"
                href="#timeline"
                onClick={(e) => {
                  e.preventDefault();
                  go('timeline');
                }}
              >
                <CalendarDays size={16} />
                Event timeline
                <ArrowUpRight size={15} />
              </a>

            </motion.div>

            <motion.div
              className="hero-meta"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span>
                <b>02</b> ROUNDS
              </span>

              <i />

              <span>
                <b>05</b> TRACKS
              </span>

              <i />

              <span>
                <b>₹50K</b> PRIZE POOL
              </span>
            </motion.div>

          </div>


          
        {/* NEXORA — LIVING CONVERGENCE */}
        <motion.div
          className="hero-art convergence-art"
          initial={reduce ? false : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <div className="orb-scene">
            {/* Orbital rings */}
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit orbit-c" />

            {/* Animated connections */}
            <svg
              className="network-lines"
              viewBox="0 0 600 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="connection-gradient">
                  <stop offset="0%" stopColor="#ff315b" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#ff315b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <g>
                <path d="M300 250 L300 55" />
                <path d="M300 250 L510 155" />
                <path d="M300 250 L490 420" />
                <path d="M300 250 L110 420" />
                <path d="M300 250 L90 155" />
              </g>
            </svg>

            {/* Central AI/ML orb */}
            <div className="core-halo" />
            <div className="core">
              <div className="core-grid" />
              <div className="core-glint" />
              <span className="core-label">
                AI / ML
                <small>THE INTELLIGENCE</small>
              </span>
            </div>

            {/* Five interactive domain nodes */}
            {domains.map((domain) => {
              const Icon = domain.icon;
              const isActive = activeDomain === domain.id;

              return (
                <button
                  key={domain.id}
                  type="button"
                  className={`domain-node ${domain.className} ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveDomain(isActive ? null : domain.id)}
                  aria-pressed={isActive}
                  aria-label={`Explore ${domain.label}`}
                >
                  <span className="domain-node-icon">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span className="domain-node-label">{domain.label}</span>
                </button>
              );
            })}

            {/* Lightweight ambient particles */}
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                className="particle"
                style={{
                  left: `${18 + ((i * 17) % 65)}%`,
                  top: `${15 + ((i * 23) % 70)}%`,
                  animationDelay: `${i * -0.7}s`,
                }}
              />
            ))}
          </div>

          {/* Selected domain description */}
          <motion.div
            className="domain-detail"
            key={activeDomain || 'default'}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
          >
            {activeDomain ? (
              <>
                <span className="detail-indicator" />
                <div>
                  <strong>{domains.find((d) => d.id === activeDomain)?.label}</strong>
                  <p>{domains.find((d) => d.id === activeDomain)?.detail}</p>
                </div>
              </>
            ) : (
              <>
                <span className="detail-indicator" />
                <p>FIVE DOMAINS. ONE CONVERGING FUTURE. SELECT A NODE.</p>
              </>
            )}
          </motion.div>

          <div className="art-caption">
            <span>FIG. 01 / CONVERGENCE</span>
            <span>IDEAS IN ORBIT ↗</span>
          </div>
        </motion.div>


                  <div className="hero-index">
                    <span>01 — 05</span>
                    <span>SCROLL TO EXPLORE</span>
                    <span className="scroll-line" />
                  </div>

                </section>

                {/* =================================
                    TICKER
                ================================= */}

                <section
                  className="ticker"
                  aria-label="Event theme"
                >
                  <div className="ticker-track">
                    {Array.from({ length: 4 }, (_, i) => (
                      <span key={i}>
                        THINK BEYOND <b>✳</b>
                        BUILD TOGETHER <b>✳</b>
                        CONVERGENCE <b>✳</b>
                        NEXORA 2027 <b>✳</b>
                      </span>
                    ))}
                  </div>
                </section>

                {/* =================================
                    ABOUT
                ================================= */}

                <section
                  id="about"
                  className="about section-pad section-block"
                >

                  <motion.div
                    {...reveal}
                    className="section-kicker"
                  >
                    01 / THE BIG IDEA
                  </motion.div>

          <div className="about-grid">

            <motion.h2 {...reveal}>
              Different minds.
              <br />
              <em>One momentum.</em>
            </motion.h2>

            <motion.div
              {...reveal}
              className="about-copy"
            >

              <p className="lead">
                The next breakthrough won't come from one
                discipline. It'll happen where they meet.
              </p>

              <p>
                NEXORA brings curious minds together to combine
                technologies, challenge assumptions and turn
                bold ideas into practical solutions for
                real-world problems.
              </p>

              <div className="micro-note">
                <span className="micro-symbol">✳</span>

                <span>
                  THE THEME
                  <b>CONVERGENCE</b>
                </span>
              </div>

            </motion.div>

          </div>

        </section>

        {/* =================================
            TRACKS
        ================================= */}

        <section
          id="tracks"
          className="tracks section-pad section-block"
        >

          <div className="section-heading">

            <div>
              <div className="section-kicker">
                02 / CHOOSE YOUR FRONTIER
              </div>

              <h2>
                Five domains.
                <br />
                <em>Infinite possibilities.</em>
              </h2>
            </div>

            <p>
              Bring your perspective. Find your intersection.
              Build something that matters.
            </p>

          </div>

          {/* AI / ML EXPLANATION */}

          <motion.div
            className="ai-banner"
            {...reveal}
            whileHover={
              reduce
                ? {}
                : {
                    y: -5,
                    borderColor: 'rgba(255,75,103,.48)'
                  }
            }
          >

            <div className="ai-banner-icon">
              <BrainCircuit size={25} />
            </div>

            <div className="ai-banner-copy">

              <span className="ai-banner-label">
                CROSS-CUTTING TECHNOLOGY
              </span>

              <h3>
                AI / ML is the intelligence.
                <em> These are the domains.</em>
              </h3>

              <p>
                Artificial Intelligence and Machine Learning
                can power solutions across all five tracks.
                It is an enabling technology, not a separate
                competition track.
              </p>

            </div>

            <div className="ai-banner-mark">
              AI
              <span>↗</span>
            </div>

          </motion.div>

          {/* FIVE TRACK CARDS */}

          <div className="track-grid">

            {tracks.map((t, i) => (
              <motion.article
                key={t.n}
                className="track-card glass"
                {...reveal}
                transition={{
                  delay: reduce ? 0 : i * 0.05,
                  duration: 0.5
                }}
                whileHover={
                  reduce
                    ? {}
                    : {
                        y: -5,
                        borderColor: 'rgba(255,75,103,.48)'
                      }
                }
              >

                <div className="track-top">

                  <span>
                    {t.n} / 05
                  </span>

                  <t.Icon size={22} />

                </div>

                <div className="track-bottom">

                  <span className="track-tag">
                    {t.tag}
                  </span>

                  <h3>{t.title}</h3>

                  <p>{t.desc}</p>

                  <span className="card-arrow">
                    <ArrowUpRight size={17} />
                  </span>

                </div>

              </motion.article>
            ))}

          </div>

        </section>

        {/* =================================
            COMPETITION FORMAT
        ================================= */}

        <section
          id="format"
          className="format section-pad section-block"
        >

          <div className="section-kicker">
            03 / THE JOURNEY
          </div>

          <div className="format-head">

            <h2>
              From first thought
              <br />
              to <em>real-world impact.</em>
            </h2>

            <p>
              Two rounds. One mission: transform a promising
              idea into a working solution.
            </p>

          </div>

          <div className="journey">

            <motion.div
              className="journey-card"
              {...reveal}

              transition={{
                delay: 0,
                duration: 0.5
              }}
              whileHover={
                reduce
                  ? {}
                  : {
                      y: -5,
                      borderColor: 'rgba(255,75,103,.48)'
                    }
              }
            >

              <div className="journey-number">
                01
              </div>

              <div className="journey-type">
                ROUND ONE <span>ONLINE</span>
              </div>

              <h3>The spark.</h3>

              <p>
                Submit your initial project proposal or
                solution idea. Entries are reviewed for
                the problem, originality, feasibility
                and technical approach.
              </p>

              <div className="round-date-note">
                <span>IDEA SUBMISSION DEADLINE</span>
                <strong>27 JANUARY 2027</strong>
                <small>Online reviews · 29–30 January</small>
              </div>

              <div className="round-fee round-fee-free">
                <span className="round-fee-label">REGISTRATION FEE</span>
                <strong>FREE</strong>
                <span className="round-fee-note">No fee for Round 1</span>
              </div>

              <div className="journey-foot">
                <Globe2 size={17} />
                ONLINE SCREENING
              </div>

            </motion.div>

            <div className="journey-connector">
              <span />
              <ArrowUpRight size={19} />
            </div>

            <motion.div
              className="journey-card journey-featured"
              {...reveal}

              transition={{
                delay: 0,
                duration: 0.5
              }}
              whileHover={
                reduce
                  ? {}
                  : {
                      y: -5,
                      borderColor: 'rgba(255,75,103,.48)'
                    }
              }
            >

              <div className="journey-number">
                02
              </div>

              <div className="journey-type">
                ROUND TWO <span>ON CAMPUS</span>
              </div>

              <h3>The build.</h3>

              <p>
                Shortlisted teams come together at BVRIT
                to develop, demonstrate and present their
                solutions to the judging panel.
              </p>

              <div className="round-date-note round-date-featured">
                <span>OFFLINE HACKATHON</span>
                <strong>12–13 FEBRUARY 2027</strong>
                <small>Shortlist announced · 1 February · Registration closes · 6 February</small>
              </div>

              <div className="round-fee round-fee-paid">
                <span className="round-fee-label">REGISTRATION FEE</span>
                <strong>₹999 <small>/ TEAM</small></strong>
                <span className="round-fee-note">For shortlisted teams entering Round 2</span>
              </div>

              <div className="journey-foot">
                <MapPin size={17} />
                BVRIT CAMPUS
              </div>

            </motion.div>

          </div>

          <div id="timeline" className="event-timeline-wrap">
            <div className="event-timeline-heading">
              <span className="section-kicker">MARK YOUR CALENDAR</span>
              <h3>The road to <em>NEXORA.</em></h3>
              <p>Five milestones. One converging experience.</p>
            </div>
            <div className="event-timeline">
              {[
                ['27 JAN', 'Idea submission deadline', 'Submit your idea for Round 1.'],
                ['29–30 JAN', 'Round 1 online reviews', 'Ideas are reviewed by the organisers.'],
                ['01 FEB', 'Shortlisted teams announced', 'Selected teams advance to Round 2.'],
                ['06 FEB', 'Round 2 registration closes', 'Shortlisted teams complete registration.'],
                ['12–13 FEB', 'Offline hackathon at BVRIT', 'Build, demonstrate and present your solution.']
              ].map(([date, title, detail], index) => (
                <div
                  className={`timeline-item ${activeTimeline === index ? 'timeline-item-active' : ''}`}
                  key={date}
                >
                  <span className="timeline-index">0{index + 1}</span>
                  <button
                    type="button"
                    className="timeline-node"
                    aria-label={`${activeTimeline === index ? 'Unselect' : 'Select'} milestone ${index + 1}: ${title}`}
                    aria-pressed={activeTimeline === index}
                    onClick={() =>
                      setActiveTimeline(current => current === index ? null : index)
                    }
                  >
                    <span className="timeline-node-core" />
                  </button>
                  <div className="timeline-content">
                    <span className="timeline-date">{date} · 2027</span>
                    <h4>{title}</h4>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* =================================
            PRIZES
        ================================= */}

        <section className="prize section-pad">

          <motion.div
            className="prize-panel"
            {...reveal}
              whileHover={
              reduce
                ? {}
                : {
                    y: -5,
                    borderColor: 'rgba(255,75,103,.48)',
                    transition: {
                      duration: 0.75,
                      ease: [0.2, 0.8, 0.2, 1]
                    }
                  }
            }
              
          >

            <div className="prize-orb" />

            <div className="prize-left">

              <div className="section-kicker">
                04 / RECOGNISING THE BOLD
              </div>

              <h2>
                Big ideas.
                <br />
                <em>Real rewards.</em>
              </h2>

              <p>
                Bring your best thinking. Make your mark.
                Take home more than an experience.
              </p>

            </div>

            <div className="prize-right">

              <span className="prize-label">
                TOTAL PRIZE POOL
              </span>

              <div className="prize-amount">
                <small>₹</small>50,000
              </div>

              <span className="prize-foot">
                FOR THE NEXT WAVE OF INNOVATORS
                <Sparkles size={14} />
              </span>

            </div>

          </motion.div>

        </section>

        {/* =================================
            ORGANISING COMMITTEE
        ================================= */}

        <section
          id="team"
          className="team section-pad section-block"
        >

          <div className="section-heading">

            <div>

              <div className="section-kicker">
                05 / THE PEOPLE BEHIND IT
              </div>

              <h2>
                Built by people.
                <br />
                <em>Powered by possibility.</em>
              </h2>

            </div>

            <p>
              Guided by faculty. Driven by student energy.
              United by curiosity.
            </p>

          </div>

          <div className="team-grid">

            {/* FACULTY */}

            <motion.div
              className="team-card glass faculty"
              {...reveal}
              whileHover={
              reduce
                ? {}
                : {
                    y: -5,
                    borderColor: 'rgba(255,75,103,.48)',
                    transition: {
                      duration: 0.75,
                      ease: [0.2, 0.8, 0.2, 1]
                    }
                  }
            }
            >

              <span className="team-label">
                FACULTY COORDINATORS
              </span>

              <div className="person">

                <span className="person-icon">
                  <Layers3 />
                </span>

                <div>
                  <h3>Dr. I. Krishna Pavan</h3>
                  <p>Faculty Coordinator</p>
                </div>

              </div>

              <div className="person">

                <span className="person-icon">
                  <Layers3 />
                </span>

                <div>
                  <h3>Dr. B. Saritha</h3>
                  <p>Faculty Coordinator</p>
                </div>

              </div>

            </motion.div>

            {/* STUDENTS */}

            <motion.div
              className="team-card glass students"
              {...reveal}
              whileHover={
              reduce
                ? {}
                : {
                    y: -5,
                    borderColor: 'rgba(255,75,103,.48)',
                    transition: {
                      duration: 0.75,
                      ease: [0.2, 0.8, 0.2, 1]
                    }
                  }
            }
            >

              <span className="team-label">
                STUDENT COORDINATORS
              </span>

              <div className="person">

                <span className="person-icon student-icon">
                  V
                </span>

                <div>
                  <h3>Sree Vidwath</h3>
                  <p>Student Coordinator</p>
                </div>

              </div>

              <div className="person">

                <span className="person-icon student-icon">
                  U
                </span>

                <div>
                  <h3>Uma Mahesh Jagarlamudi</h3>
                  <p>Student Coordinator</p>
                </div>

              </div>

              <div className="person">

                <span className="person-icon student-icon">
                  H
                </span>

                <div>
                  <h3>Hemanth Sai</h3>
                  <p>Student Coordinator</p>
                </div>

              </div>

            </motion.div>

          </div>

        </section>

        {/* =================================
            FAQ
        ================================= */}

        <section
          id="faq"
          className="faq section-pad section-block"
        >

          <div className="faq-grid">

            <div>

              <div className="section-kicker">
                06 / QUICK CLARITY
              </div>

              <h2>
                Questions?
                <br />
                <em>We've got you.</em>
              </h2>

              <p className="faq-intro">
                A few things to know before you take the leap.
              </p>

            </div>

            <div className="faq-list">

              {faqs.map(([q, a], i) => (
                <div
                  className={`faq-item ${
                    openFaq === i ? 'active' : ''
                  }`}
                  key={q}
                >

                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === i ? -1 : i)
                    }
                    aria-expanded={openFaq === i}
                  >

                    <span>{q}</span>

                    <ChevronDown size={18} />

                  </button>

                  {openFaq === i && (
                    <motion.p
                      initial={
                        reduce
                          ? false
                          : { opacity: 0, y: -5 }
                      }
                      animate={{
                        opacity: 1,
                        y: 0
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {a}
                    </motion.p>
                  )}

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* =================================
            REGISTRATION
        ================================= */}

        <section
          id="register"
          className="register section-pad"
        >

          <motion.div
            className="register-box"
            {...reveal}
              whileHover={
            reduce
              ? {}
              : {
                  y: -5,
                  borderColor: 'rgba(255,75,103,.48)',
                  transition: {
                    duration: 0.75,
                    ease: [0.2, 0.8, 0.2, 1]
                  }
                }
          }
          >

            <div className="register-glow" />

            <div className="section-kicker">
              YOUR NEXT CHAPTER STARTS HERE
            </div>

            <h2>
              Ready to make
              <br />
              <em>something matter?</em>
            </h2>

            <p>
              Bring your curiosity. Find your people.
              Build the unexpected.
            </p>

            <a
              className="btn-primary"
              href="https://unstop.com/p/nexora-2k27-bvrit-narsapur-1912219"
              target="_blank"
              rel="noopener noreferrer"
            >
              Register on Unstop
              <ArrowUpRight size={17} />
            </a>

            <span className="register-note">
              OFFICIAL REGISTRATION · UNSTOP
            </span>

          </motion.div>

        </section>

      </main>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="footer section-pad">

        <div className="footer-top">

          <div className="footer-brand">

            <div className="brand">

              <span className="brand-mark">
                <Atom size={21} />
              </span>

              <span>
                NEXORA
                <small>HACKATHON 2027</small>
              </span>

            </div>

            <p>
              At the crossroads of technology.
            </p>

          </div>

          <div className="footer-org">

            <img
              src="/assets/bvrit-logo.jpg"
              alt="Vishnu and BVRIT logo"
            />

            <span>
              ORGANISED BY
              <br />
              <b>SPECIAL LAB OF AI/ML</b>
              <br />
              DEPARTMENT OF ECE · BVRIT
            </span>

          </div>

          <div className="footer-links">

            {nav.map(([label, id]) => (
              <button
                key={id}
                onClick={() => go(id)}
              >
                {label}
              </button>
            ))}

          </div>

        </div>

        <div className="footer-contact" id="contact">
          <div className="footer-contact-copy">
            <span className="footer-contact-kicker">CONTACT &amp; QUERIES</span>
            <h3>Have a question?</h3>
            <p>For clarifications about submissions, shortlisting or the event, reach out to our organising team.</p>
          </div>

          <a
            className="footer-contact-link"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=nexorabvrit2027@gmail.com&su=NEXORA%202027%20-%20Query"
          >
            <span>
              <small>EMAIL THE ORGANISERS</small>
              nexorabvrit2027@gmail.com
            </span>
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="footer-bottom">

          <span>
            © 2027 NEXORA HACKATHON
          </span>

          <span>
            IDEAS DON'T STAY IN SILOS. NEITHER SHOULD WE.
          </span>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go('top');
            }}
          >
            BACK TO TOP ↑
          </a>

        </div>
        <div className="developer-credit">
          <span>Crafted with care by</span>
          <a
              className="credit-name"
              href="https://www.linkedin.com/in/sreevidwath/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vidwath
          </a>
          <span className="credit-dot">·</span>
          <a
            href="https://vidwath-portfoilo.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View portfolio ↗
          </a>
        </div>

      </footer>

    </div>
  );
}

// ==========================================
// RENDER
// ==========================================

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
