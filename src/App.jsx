import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Clock,
  Globe,
  Mail,
  Menu,
  X,
} from 'lucide-react';

import BlurText from './components/BlurText/BlurText.jsx';
import { TECH_LOGO_MAP } from './components/TechLogos.jsx';

import AccordionGallery from './components/rb/AccordionGallery/AccordionGallery.jsx';
import CircularText from './components/rb/CircularText/CircularText.jsx';
import ClickSpark from './components/rb/ClickSpark/ClickSpark.jsx';
import FadeContent from './components/rb/FadeContent/FadeContent.jsx';
import Galaxy from './components/rb/Galaxy/Galaxy.jsx';
import GlowCursor from './components/rb/GlowCursor/GlowCursor.jsx';
import HalftoneReveal from './components/rb/HalftoneReveal/HalftoneReveal.jsx';
import LogoLoop from './components/rb/LogoLoop/LogoLoop.jsx';
import RubberSegment from './components/rb/RubberSegment/RubberSegment.jsx';
import SplitText from './components/rb/SplitText/SplitText.jsx';
import TiltedCard from './components/rb/TiltedCard/TiltedCard.jsx';

import {
  CERTIFICATIONS,
  EXPERIENCES,
  LEADERSHIP,
  PROJECTS,
  SITE_META,
  TOOLBOX_SKILLS,
} from './data/portfolioData.js';
import './App.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Milestones & Leadership', href: '#milestones' },
  { label: 'Contact', href: '#contact' },
];

const MILESTONE_SEGMENTS = [
  { value: 'leadership', label: 'Leadership & Honours (04)' },
  { value: 'certifications', label: 'Certifications (04)' },
];

const GREETING_WHEEL_TEXT =
  'नमस्ते  •  hey  •  こんにちは  •  bonjour  •  hola  •  안녕하세요  •  σας γεια  •  ';

function formatNashikTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST (GMT+5:30)';
  }
}

function App() {
  const [introPhase, setIntroPhase] = useState('enter'); // 'enter' | 'exit' | 'done'
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [progressNotice, setProgressNotice] = useState(null);
  const [milestoneTab, setMilestoneTab] = useState('leadership');
  const [localTime, setLocalTime] = useState(formatNashikTime);

  useEffect(() => {
    if (introPhase !== 'enter') return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setIntroPhase('exit'), reduced ? 300 : 1550);
    return () => window.clearTimeout(timer);
  }, [introPhase]);

  useEffect(() => {
    if (introPhase !== 'exit') return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setIntroPhase('done'), reduced ? 180 : 480);
    return () => window.clearTimeout(timer);
  }, [introPhase]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setLocalTime(formatNashikTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const techLogos = useMemo(
    () =>
      TOOLBOX_SKILLS.map((skill) => {
        const entry = TECH_LOGO_MAP[skill.name];
        return {
          node: <span className="tech-logo-node">{entry?.icon}</span>,
          title: skill.name,
          hoverColor: entry?.hoverColor ?? '#ff3d9a',
          ariaLabel: skill.name,
        };
      }),
    []
  );

  const bladePanels = useMemo(() => {
    const palettes = ['black', 'purple', 'pink', 'white'];
    const leadershipBlades = [
      {
        id: 'innovate-mh',
        num: '01',
        kicker: 'HACKATHON WINNER',
        shortTitle: 'INNOVATE MH',
        title: '1st Prize · Innovate Maharashtra',
        org: 'State-Level Hackathon',
        copy: 'Awarded 1st place for designing and pitching a calm, human-centred technology solution under hackathon pressure.',
        foot: 'RANK #01 · INNOVATION',
      },
      ...LEADERSHIP.map((lead, idx) => ({
        id: lead.org,
        num: `0${idx + 2}`,
        kicker: lead.tag,
        shortTitle: idx === 0 ? 'E-CELL' : idx === 1 ? 'YI KBTCOE' : 'IEEE',
        title: lead.role,
        org: lead.org,
        copy: lead.copy,
        foot: idx === 0 ? 'AIR 51 · NEC-2025' : 'CAMPUS LEADERSHIP',
      })),
    ];

    const certShortTitles = ['DELOITTE', 'POWER BI', 'ADV. EXCEL', 'IEEE XPLORE'];

    const certBlades = CERTIFICATIONS.map((cert, idx) => ({
      id: cert.code,
      num: `0${idx + 1}`,
      kicker: cert.code,
      shortTitle: certShortTitles[idx] || cert.code,
      title: cert.title,
      org: cert.issuer,
      copy: `Verified hands-on credential focusing on ${cert.issuer.toLowerCase()} workflows and practical analytical storytelling.`,
      foot: 'VERIFIED CREDENTIAL',
    }));

    const source = milestoneTab === 'leadership' ? leadershipBlades : certBlades;

    return source.map((item, idx) => {
      const tone = palettes[idx % palettes.length];
      return {
        id: item.id,
        label: item.title,
        panelClassName: `blade-panel--${tone}`,
        render: (isActive) => (
          <div className="blade-inner">
            <div className="blade-top">
              <span className="blade-num">{item.num}</span>
              {isActive && <span className="blade-kicker">{item.kicker}</span>}
            </div>

            {isActive ? (
              <div className="blade-expanded-body">
                <span className="blade-org">{item.org}</span>
                <h3 className="blade-title">{item.title}</h3>
                <p className="blade-copy">{item.copy}</p>
              </div>
            ) : (
              <span className="blade-collapsed-title">{item.shortTitle}</span>
            )}

            {isActive ? (
              <div className="blade-foot">
                <span>{item.foot}</span>
                <span>{item.num} / 04</span>
              </div>
            ) : (
              <span />
            )}
          </div>
        ),
      };
    });
  }, [milestoneTab]);

  function navigateTo(href) {
    setActiveSection(href);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  const heroRevealed = introPhase === 'done';

  return (
    <ClickSpark
      sparkColor={['#ff3d9a', '#a855f7', '#ffffff']}
      sparkSize={12}
      sparkRadius={24}
      sparkCount={8}
      shape="star"
    >
      <div className="site-root">
        {/* OPENING MULTILINGUAL GREETING WHEEL */}
        {introPhase !== 'done' && (
          <div
            className={`intro-overlay ${introPhase === 'exit' ? 'is-exiting' : ''}`}
            onClick={() => setIntroPhase('exit')}
            aria-label="Welcome greetings in multiple languages"
          >
            <div className="intro-wheel-stage">
              <CircularText
                text={GREETING_WHEEL_TEXT}
                repeat={2}
                fill={false}
                size={1520}
                fontSize={64}
                fontWeight={700}
                letterSpacing={0.04}
                color="#ffffff"
                spinDuration={introPhase === 'enter' ? 7.5 : 0}
                direction="counterclockwise"
                startAngle={34}
                onHover="slowDown"
                className="intro-wheel-circular"
              />
            </div>
          </div>
        )}

        {/* GLOBAL GLOW CURSOR OVERLAY */}
        <div className="glow-cursor-overlay" aria-hidden="true">
          <GlowCursor
            color="#7c3aed"
            intensity={1.25}
            trailWidth={3}
            linger={1.3}
            glow={1.1}
            hotspot={0.8}
            followSpeed={0.65}
            quality="medium"
            maxDevicePixelRatio={1.25}
            blendMode="normal"
            enabled={introPhase === 'done'}
            clickBurst
          />
        </div>

        {/* ================================================================
            MINIMAL TOP-RIGHT HEADER
            ================================================================ */}
        <header className={`nav-header ${scrolled ? 'is-scrolled' : ''}`}>
          <div className="nav-right">
            {!scrolled && (
              <nav className="nav-stack" aria-label="Main navigation">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={activeSection === item.href ? 'is-active' : ''}
                    onClick={() => setActiveSection(item.href)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}

            <button
              type="button"
              className={`nav-menu-btn ${scrolled ? '' : 'nav-menu-btn--mobile-only'}`}
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </header>

        {/* FULLSCREEN MENU OVERLAY */}
        {menuOpen && (
          <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
            <div className="menu-overlay-top">
              <button
                type="button"
                className="nav-menu-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <div>
              <div className="menu-overlay-label">Navigation</div>
              <nav className="menu-overlay-links">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`menu-overlay-link ${activeSection === item.href ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="menu-overlay-foot">
              <span>INDIA · {localTime}</span>
              <span>PORTFOLIO 2026</span>
              <span>{SITE_META.email}</span>
            </div>
          </div>
        )}

        <main>
          {/* ================================================================
              HERO SECTION (OBSIDIAN BLACK + GALAXY + CENTERED TYPE)
              ================================================================ */}
          <section id="home" className="hero-canvas">
            <div className="hero-galaxy-layer" aria-hidden="true">
              <Galaxy
                starColors={['#ffffff', '#c084fc', '#ff3d9a', '#8b5cf6']}
                density={1.0}
                layers={3}
                dpr={1.25}
                intro={false}
                disableAnimation={introPhase === 'enter' || scrolled}
                glowIntensity={0.35}
                twinkleIntensity={0.4}
                starSpeed={0.45}
                speed={0.85}
                mouseInteraction
                mouseRepulsion
                repulsionStrength={1.6}
                clickWarp
                transparent
              />
            </div>

            {heroRevealed && (
              <div className="hero-center-stack">
                <BlurText
                  text="CREATIVE TECHNOLOGIST"
                  delay={35}
                  stepDuration={0.28}
                  blur={5}
                  trigger="load"
                  animateBy="words"
                  direction="top"
                  className="hero-eyebrow-outlined"
                />

                <SplitText
                  tag="h1"
                  text="DIYA WALUNJ"
                  className="hero-name-solid"
                  delay={45}
                  duration={1.0}
                  splitType="chars"
                  effect="rise"
                  hoverEffect="lift"
                  trigger="load"
                  color="#ffffff"
                  accentColor="#ff3d9a"
                />

                <div className="hero-location-wrap">
                  <span className="hero-location">LOCATED IN INDIA</span>
                  <div className="india-tricolor" aria-label="Indian tricolor accent">
                    <span />
                    <span>
                      <i className="india-blue-dot" />
                    </span>
                    <span />
                  </div>
                </div>
              </div>
            )}

            <a
              href="#about"
              className="hero-scroll-cue"
              onClick={() => setActiveSection('#about')}
            >
              Explore ↓
            </a>
          </section>

          {/* ================================================================
              01 · ABOUT * ME (OBSIDIAN BLACK)
              ================================================================ */}
          <section id="about" className="about-canvas">
            <div className="container-wide">
              <h2 className="editorial-heading editorial-heading--dark">
                ABOUT ME
              </h2>

              <FadeContent
                className="about-bento"
                blur={8}
                duration={0.85}
                threshold={0.08}
                stagger={0.12}
              >
                {/* Left Column: HalftoneReveal Portrait of Diya */}
                <div className="bento-portrait-col">
                  <HalftoneReveal
                    src="/diya-portrait.jpg"
                    fit="cover"
                    mode="mono"
                    shape="dot"
                    cellSize={7}
                    dotScale={1.05}
                    paperColor="#06040a"
                    inkColor="#ffffff"
                    contrast={1.15}
                    revealRadius={140}
                    linger={1.1}
                    clickBurst
                  />
                  <div className="bento-portrait-overlay">
                    <div className="bento-portrait-top">
                      <span>DIYA WALUNJ</span>
                      <span style={{ color: '#ff3d9a' }}>DW-01</span>
                    </div>
                    <div className="bento-portrait-bottom">
                      <strong>IT Graduate · Designer</strong>
                    </div>
                  </div>
                </div>

                {/* Right Column: Clean Bio Card */}
                <div className="bento-bio-col">
                  <div className="bento-bio-body">
                    <p className="bento-bio-text">
                      I’m an Information Technology graduate exploring the space where technology
                      meets creativity, skilled in <strong>Data analysis, Python, and Data visualization</strong>.
                      I am also a <strong>cybersecurity enthusiast</strong> with a keen interest in
                      digital security, emerging threats, and technology.
                    </p>
                    <p className="bento-bio-text">
                      Alongside technology, I enjoy working with design tools like{' '}
                      <strong>Canva and Figma</strong>, turning ideas into creative expressions.
                      Outside of tech, I find balance and inspiration through photography,
                      videography, running, cycling, and badminton, keeping both my mind and body
                      active.
                    </p>
                  </div>
                </div>
              </FadeContent>

              {/* Single-Line Tech Logo Strip */}
              <FadeContent
                className="tech-bar"
                aria-label="Technologies and tools"
                blur={6}
                duration={0.8}
                delay={0.12}
                threshold={0.08}
              >
                <LogoLoop
                  logos={techLogos}
                  speed={65}
                  direction="left"
                  gap={46}
                  logoHeight={30}
                  labels="hover"
                  muted={0.22}
                  scaleOnHover
                  fadeOut
                  pauseOnHover
                  style={{ '--logoloop-pad': '16px' }}
                />
              </FadeContent>
            </div>
          </section>

          {/* ================================================================
              02 · PROJECTS (GALLERY WHITE, 3D TILTED LINKEDIN EXHIBITION)
              ================================================================ */}
          <section id="projects" className="work-canvas">
            <FadeContent className="container-wide" effect="focus" duration={0.8} threshold={0.08}>
              <div className="projects-header-row">
                <h2 className="editorial-heading editorial-heading--light">
                  PROJECTS
                </h2>
              </div>

              {progressNotice && (
                <div className="project-progress-toast" role="status" aria-live="polite">
                  <Clock size={15} />
                  <span>
                    <strong>{progressNotice}</strong> is currently <strong>in progress</strong> (live build coming soon).
                  </span>
                </div>
              )}

              <div className="projects-zigzag-grid">
                {PROJECTS.map((project, idx) => {
                  const hasThumb = Boolean(project.thumbnail);
                  const spanClass =
                    idx === 0
                      ? 'project-slot--wide'
                      : idx === 1
                        ? 'project-slot--compact'
                        : 'project-slot--full';
                  const toneClass = `project-tilt-shell--${project.surface}`;
                  const isExternal = Boolean(project.url);

                  const cardInner = (
                    <TiltedCard
                      containerWidth="100%"
                      containerHeight="100%"
                      imageWidth="100%"
                      imageHeight="100%"
                      rotateAmplitude={hasThumb ? 7 : 4}
                      scaleOnHover={1.015}
                      glare={0.45}
                      glareColor={project.accent}
                      shadow={0.32}
                      parallax={0.9}
                      radius={24}
                      showTooltip={false}
                      intro={false}
                      className={`project-tilted-card ${toneClass}${hasThumb ? '' : ' project-tilted-card--textonly'}`}
                    >
                      <div className={`project-og-card${hasThumb ? '' : ' project-og-card--textonly'}`}>
                        {/* LinkedIn-style Browser Domain Header */}
                        <div className="project-og-chrome">
                          <div className="project-og-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                          </div>
                          <div className="project-og-url">
                            <Globe size={11} />
                            <span>{project.domain}</span>
                          </div>
                          <span
                            className={`project-og-status ${
                              project.status === 'in-progress'
                                ? 'is-progress'
                                : 'is-live'
                            }`}
                          >
                            {project.status === 'live' ? 'LIVE SITE' : 'IN PROGRESS'}
                          </span>
                        </div>

                        {hasThumb ? (
                          <>
                            {/* Thumbnail Viewport + Hover Curtain Reveal */}
                            <div className="project-og-media">
                              <img
                                src={project.thumbnail}
                                alt={`${project.title} website preview thumbnail`}
                                data-kind={project.kind}
                                loading="lazy"
                                draggable={false}
                              />

                              <div className="project-hover-curtain">
                                <span className="project-hover-cat">{project.category}</span>
                                <p className="project-hover-desc">{project.description}</p>
                                <div className="project-hover-tags">
                                  {project.tags.slice(0, 3).map((tag) => (
                                    <span key={tag}>{tag}</span>
                                  ))}
                                </div>
                                <span className="project-hover-cta">
                                  Open {project.domain} <ArrowUpRight size={13} />
                                </span>
                              </div>
                            </div>

                            {/* LinkedIn-Style Domain Meta Footer */}
                            <div className="project-og-foot">
                              <div className="project-og-meta">
                                <div className="project-og-title-row">
                                  <span className="project-og-num-inline">{project.number}</span>
                                  <h3 className="project-og-title">{project.title}</h3>
                                </div>
                                <p className="project-og-tagline">{project.tagline}</p>
                                <p className="project-mobile-desc">{project.description}</p>
                              </div>
                              <span className="project-og-action" aria-hidden="true">
                                <ArrowUpRight size={17} />
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="project-textonly-stage">
                            <div className="project-textonly-main">
                              <div className="project-og-title-row">
                                <span className="project-og-num-inline">{project.number}</span>
                                <h3 className="project-og-title project-og-title--lg">
                                  {project.title}
                                </h3>
                              </div>
                              <p className="project-og-tagline">{project.tagline}</p>
                              <p className="project-mobile-desc">{project.description}</p>
                            </div>

                            <div className="project-textonly-cta-wrap">
                              <span className="project-textonly-pill">
                                <Clock size={14} /> Currently In Progress
                              </span>
                              <span className="project-og-action" aria-hidden="true">
                                <Clock size={16} />
                              </span>
                            </div>

                            <div className="project-hover-curtain project-hover-curtain--textonly">
                              <span className="project-hover-cat">{project.category}</span>
                              <p className="project-hover-desc">{project.description}</p>
                              <div className="project-hover-tags">
                                {project.tags.map((tag) => (
                                  <span key={tag}>{tag}</span>
                                ))}
                              </div>
                              <span className="project-hover-cta">
                                Currently In Progress <Clock size={13} />
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </TiltedCard>
                  );

                  return (
                    <div key={project.id} className={`project-zigzag-slot ${spanClass}`}>
                      {isExternal ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card-trigger"
                          aria-label={`${project.title}: ${project.description} (opens in a new tab)`}
                        >
                          {cardInner}
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="project-card-trigger"
                          onClick={() => {
                            if (project.status === 'in-progress') {
                              setProgressNotice(project.title);
                              window.setTimeout(() => setProgressNotice(null), 4200);
                            }
                            setSelectedProject(project);
                          }}
                          aria-label={`${project.title}: ${
                            project.status === 'in-progress'
                              ? 'Currently in progress.'
                              : project.description
                          }`}
                        >
                          {cardInner}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </FadeContent>
          </section>

          {/* ================================================================
              03 · EXPERIENCE (OBSIDIAN BLACK EDITORIAL TIMELINE)
              ================================================================ */}
          <section id="experience" className="experience-canvas">
            <FadeContent className="container-wide" blur={6} duration={0.8} threshold={0.08}>
              <div className="experience-header-row">
                <h2 className="editorial-heading editorial-heading--dark">
                  EXPERIENCE
                </h2>
                <span className="experience-sub-badge">
                  {String(EXPERIENCES.length).padStart(2, '0')} CAREER CHAPTERS
                </span>
              </div>

              <div className="experience-timeline" aria-label="Work experience">
                {EXPERIENCES.map((item) => (
                  <article className="experience-entry" key={item.org}>
                    <div className="experience-entry-index" aria-hidden="true">
                      <span>{item.index}</span>
                    </div>
                    <div className="experience-entry-card" style={{ '--experience-accent': item.accent }}>
                      <div className="experience-entry-top">
                        <span className="experience-entry-org">{item.org}</span>
                      </div>
                      <h3 className="experience-entry-role">{item.role}</h3>
                      <p className="experience-entry-copy">{item.copy}</p>
                    </div>
                  </article>
                ))}
              </div>
            </FadeContent>
          </section>

          {/* ================================================================
              04 · MILESTONES & LEADERSHIP (GSAP EXPANDING BLADES GALLERY)
              ================================================================ */}
          <section id="milestones" className="journey-canvas">
            <FadeContent className="container-wide" blur={6} duration={0.8} threshold={0.08}>
              <div className="journey-header">
                <h2 className="editorial-heading editorial-heading--light">
                  MILESTONES &amp; LEADERSHIP
                </h2>

                <RubberSegment
                  items={MILESTONE_SEGMENTS}
                  value={milestoneTab}
                  onChange={setMilestoneTab}
                  trackColor="#09060e"
                  thumbColor="#ff3d9a"
                  textColor="#ffffff"
                  activeTextColor="#ffffff"
                  radius={999}
                  equalSlots={false}
                />
              </div>

              <div className="blade-gallery">
                <AccordionGallery
                  key={milestoneTab}
                  items={bladePanels}
                  defaultIndex={0}
                  height={420}
                  gap={14}
                  radius={24}
                  expandRatio={0.55}
                  duration={0.42}
                  tilt={5}
                  trigger="hover"
                  showLabels={false}
                  grayscale={false}
                />
              </div>
            </FadeContent>
          </section>
        </main>

        {/* ================================================================
            FOOTER (ROUNDED OBSIDIAN BLACK MONUMENTAL CTA)
            ================================================================ */}
        <footer id="contact" className="footer-canvas">
          <div className="container-wide">
            <FadeContent className="footer-cta-center" effect="focus" duration={0.9} threshold={0.1}>
              <div className="footer-kicker">Ready to build something thoughtful ?</div>

              <div className="footer-giant-row">
                <a className="footer-giant-link" href={`mailto:${SITE_META.email}`}>
                  <span>LET’S MAKE IT HAPPEN</span>
                </a>

              </div>

              <ArrowDown className="footer-contact-cue" aria-hidden="true" />

              <div className="footer-contact-icons" aria-label="Contact links">
                <a href="https://www.instagram.com/diawalunj/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
                  <svg className="footer-contact-mark--instagram" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle className="footer-contact-icon-dot" cx="17.5" cy="6.8" r="1" />
                  </svg>
                </a>
                <a href={SITE_META.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
                  <svg className="footer-contact-mark--brand" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5.2 8.5H2.1V22h3.1V8.5ZM3.7 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM22 13.2c0-4.1-2.2-6-5.2-6a4.5 4.5 0 0 0-4 2.2V8.5H9.7V22h3.1v-7.4c0-2 .4-4 2.9-4s2.6 2.3 2.6 4.1V22h3.1l.6-8.8Z" />
                  </svg>
                </a>
                <a href={SITE_META.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
                  <svg className="footer-contact-mark--brand" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2 4.4 4.4 0 0 1 .1-3.2s1-.3 3.4 1.2a11.8 11.8 0 0 1 6.2 0C18 3.9 19 4.2 19 4.2a4.4 4.4 0 0 1 .1 3.2 4.7 4.7 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6 .4.4.8 1 .8 2v3.3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                </a>
                <a href={`mailto:${SITE_META.email}`} aria-label="Email" title="Email">
                  <Mail size={21} />
                </a>
              </div>
            </FadeContent>

            <div className="footer-bottom-meta">
              <div className="footer-top-center">
                <button
                  type="button"
                  className="top-circle-btn"
                  onClick={() => navigateTo('#home')}
                  aria-label="Back to top"
                >
                  <ArrowUp size={18} />
                </button>
                <span>Crafted by Diya</span>
              </div>
            </div>
          </div>
        </footer>

        {/* PROJECT MODAL */}
        {selectedProject && (
          <div
            className="case-backdrop"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
          >
            <div className="case-modal" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="case-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={17} />
              </button>

              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11.5,
                  color: '#ff3d9a',
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                {selectedProject.number} · {selectedProject.category}
              </div>

              <h2
                id="case-title"
                style={{
                  margin: '0 0 8px',
                  fontSize: 32,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                }}
              >
                {selectedProject.title}
              </h2>

              {selectedProject.status === 'in-progress' && (
                <div className="case-progress-banner">
                  <Clock size={16} />
                  <span>
                    Currently <strong>In Progress</strong> (active build under development).
                  </span>
                </div>
              )}

              <p style={{ margin: '0 0 16px', fontSize: 16, color: '#524769', lineHeight: 1.6 }}>
                {selectedProject.tagline}
              </p>

              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.68 }}>
                {selectedProject.note} {selectedProject.description}
              </p>

              <div className="case-list">
                <strong
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    letterSpacing: '0.08em',
                    color: '#6d28d9',
                  }}
                >
                  KEY HIGHLIGHTS
                </strong>
                <ul>
                  {selectedProject.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="case-tag-row">
                {selectedProject.tags.map((t) => (
                  <span key={t} className="case-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </ClickSpark>
  );
}

export default App;
