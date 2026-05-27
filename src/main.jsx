import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronDown,
  CircleX,
  CloudCog,
  Cpu,
  DatabaseZap,
  Download,
  Headphones,
  Mail,
  Mic2,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap
} from 'lucide-react';
import './styles.css';

const services = [
  { icon: BrainCircuit, title: 'AI Consulting', text: 'Enterprise AI strategy, use-case prioritization, architecture, and adoption roadmaps.' },
  { icon: Workflow, title: 'AI Automations', text: 'Automate complex tasks, increase operational speed, and reduce repetitive work.' },
  { icon: Bot, title: 'AI Chatbots', text: '24/7 availability, instant support, and customer journeys that feel precise.' },
  { icon: Mic2, title: 'AI Voice Bots', text: 'Engage customers, qualify requests, and automate conversations at scale.' },
  { icon: Cpu, title: 'Custom Development', text: 'Product engineering and enterprise software tailored to the business system.' },
  { icon: Headphones, title: 'Tech Support', text: 'Reliable support, minimized downtime, and disciplined response operations.' },
  { icon: DatabaseZap, title: 'Data Platforms', text: 'Unified data layers, dashboards, predictive analytics, and decision intelligence.' },
  { icon: CloudCog, title: 'Cloud Transformation', text: 'Modern infrastructure, scalable deployments, and secure migration programs.' }
];

const valueCards = [
  ['24/7 Support', 'Always-on assistance for critical workflows and customer-facing systems.'],
  ['Fast Deployment', 'Rapid pilots, clean implementation cycles, and measurable value within weeks.'],
  ['Secure & Scalable', 'Enterprise-grade patterns built for compliance, growth, and continuity.']
];

const capabilities = [
  ['Process Mining', 'Identify bottlenecks, expose hidden delays, and optimize workflows.'],
  ['RPA Integration', 'Automate repetitive, rule-based tasks across tools and departments.'],
  ['Predictive Analytics', 'Forecast demand, risk, and performance trends before they surface.']
];

const testimonials = [
  {
    name: 'John Smith',
    role: 'CEO, TechCorp',
    quote: "Quantum Global's AI solutions revolutionized our workflow. Their automation tools significantly reduced manual tasks, boosting our team's productivity by 40%."
  },
  {
    name: 'Robert Davis',
    role: 'Manager, Global Solutions',
    quote: "Their 24/7 support and fast deployment ensured minimal downtime for our critical systems. A reliable partner for serious tech operations."
  },
  {
    name: 'Alice Johnson',
    role: 'Director, Nyk Inc.',
    quote: 'The custom chatbot transformed our customer service. Response times improved dramatically, and customer satisfaction soared.'
  }
];

const faqs = [
  ['What industries do you serve with your AI solutions?', 'We work across technology, services, finance, operations-heavy businesses, and mid-enterprise teams with complex workflows. The engagement starts by mapping business value, not by forcing a tool.'],
  ['How secure are your chatbot and voice assistant solutions?', 'Security is designed into the architecture from the beginning: access controls, data boundaries, auditability, and deployment choices aligned with enterprise requirements.'],
  ['Can your solutions integrate with our existing systems?', 'Yes. We design around existing CRMs, ERPs, helpdesks, databases, cloud platforms, internal tools, and reporting systems so adoption is practical.'],
  ['What kind of support do you offer post-implementation?', 'Quantum Global supports deployment, monitoring, iteration, documentation, and improvement cycles after launch, including operational handover when needed.']
];

function Logo({ mode = 'dark' }) {
  const fill = mode === 'light' ? '#FAFAF9' : '#121212';
  return (
    <div className="logo" aria-label="Quantum Global">
      <svg className="logo-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 830 720" role="img" aria-hidden="true">
        <path transform="translate(-40 710) scale(1,-1)" d="M40 350Q40 274 66.5 208Q93 142 141 93.5Q189 45 254 17.5Q319 -10 395 -10Q472 -10 537 18Q580 36 615 64L679 0H789L671 118Q703 158 724 208Q750 274 750 350Q750 427 723.5 492.5Q697 558 649 606.5Q601 655 536.5 682.5Q472 710 395 710Q319 710 254 682.5Q189 655 141 606.5Q93 558 66.5 492.5Q40 427 40 350ZM130 350Q130 429 164.5 491Q199 553 259 589Q319 625 395 625Q472 625 531.5 589Q591 553 625.5 491Q660 429 660 350Q660 271 626 209Q617 194 608 181L489 300H379L553 126Q543 118 532 111Q472 75 395 75Q319 75 259 111Q199 147 164.5 209Q130 271 130 350Z" fill={fill}/>
        <path transform="translate(-40 710) scale(1,-1)" d="M740 50 L810 120 L860 70 L790 0 Z" fill={fill}/>
      </svg>
      <span>Quantum Global</span>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.16 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function useHeroKinetics(heroRef) {
  useEffect(() => {
    let frame = 0;

    const updateScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, Math.abs(rect.top) / Math.max(1, rect.height * 0.72)));
      heroRef.current.style.setProperty('--scroll', progress.toFixed(3));
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [heroRef]);
}

function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) setActiveSection(visible.target.id);
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0.1, 0.25, 0.5] });

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
}

function AnimatedNumber({ value, suffix = '' }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const duration = 950;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(value * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.45 });

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return <strong ref={ref}>{displayValue}{suffix}</strong>;
}

function MagneticLink({ className = '', href = '#', children, onClick }) {
  const ref = useRef(null);

  const onPointerMove = (event) => {
    const element = ref.current;
    if (!element || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.setProperty('--tx', `${x * 0.16}px`);
    element.style.setProperty('--ty', `${y * 0.22}px`);
  };

  const reset = () => {
    const element = ref.current;
    if (!element) return;
    element.style.setProperty('--tx', '0px');
    element.style.setProperty('--ty', '0px');
  };

  return (
    <a
      ref={ref}
      className={`magnetic ${className}`}
      href={href}
      onClick={onClick}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </a>
  );
}

function AuditModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="audit-title">
      <button className="modal-backdrop" aria-label="Close request audit modal" onClick={onClose}></button>
      <div className="audit-modal">
        <div className="modal-head">
          <div>
            <p className="label">Request audit</p>
            <h2 id="audit-title">Map the highest-value automation opportunity.</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close modal"><CircleX size={22} /></button>
        </div>
        <form className="audit-form">
          <label>Full name<input name="name" placeholder="Your name" /></label>
          <label>Work email<input name="email" type="email" placeholder="name@company.com" /></label>
          <label>Role<select name="role" defaultValue=""><option value="" disabled>Select role</option><option>CTO / CIO</option><option>Founder</option><option>Operations leader</option><option>Procurement / Innovation</option></select></label>
          <label>Company size<select name="size" defaultValue=""><option value="" disabled>Select size</option><option>100-500 employees</option><option>500-2,000 employees</option><option>2,000+ employees</option></select></label>
          <label className="wide">Priority area<textarea name="priority" rows="4" placeholder="Tell us what workflow, support process, or platform needs to move faster." /></label>
          <button className="btn primary wide" type="button">Submit audit request <ArrowRight size={18} /></button>
        </form>
      </div>
    </div>
  );
}

function App() {
  useReveal();
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [auditOpen, setAuditOpen] = useState(false);
  const heroRef = useRef(null);
  const serviceListRef = useRef(null);
  const serviceButtonRefs = useRef([]);
  const manualServiceHoldUntil = useRef(0);
  const sectionIds = useMemo(() => ['top', 'services', 'approach', 'proof', 'faq', 'contact'], []);
  const activeSection = useActiveSection(sectionIds);
  useHeroKinetics(heroRef);

  useEffect(() => {
    const onMove = (event) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3);
      const y = ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3);
      heroRef.current.style.setProperty('--mx', x);
      heroRef.current.style.setProperty('--my', y);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (Date.now() < manualServiceHoldUntil.current) return;
      setActiveService((current) => (current + 1) % services.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const list = serviceListRef.current;
    const button = serviceButtonRefs.current[activeService];
    if (!list || !button || !window.matchMedia('(max-width: 980px)').matches) return;

    const target = button.offsetLeft - (list.clientWidth - button.clientWidth) / 2;
    list.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }, [activeService]);

  const active = services[activeService];
  const ActiveIcon = active.icon;
  const selectService = (index) => {
    manualServiceHoldUntil.current = Date.now() + 9000;
    setActiveService(index);
  };
  const openAudit = (event) => {
    event.preventDefault();
    setAuditOpen(true);
  };

  return (
    <>
      <header className="site-header">
        <a href="#top" className="brand-link"><Logo /></a>
        <nav aria-label="Primary navigation">
          <a className={activeSection === 'services' ? 'active' : ''} href="#services">Services</a>
          <a className={activeSection === 'approach' ? 'active' : ''} href="#approach">Approach</a>
          <a className={activeSection === 'proof' ? 'active' : ''} href="#proof">Proof</a>
          <a className={activeSection === 'faq' ? 'active' : ''} href="#faq">FAQ</a>
        </nav>
        <MagneticLink className="header-cta" href="#contact">Book a call <ArrowRight size={16} /></MagneticLink>
      </header>

      <main id="top">
        <section className="hero" ref={heroRef}>
          <div className="hero-vectors" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="kicker"><span></span> Mid-enterprise AI systems</p>
              <h1>Automate. Accelerate. Quantum.</h1>
              <p className="hero-lede">Future-ready technology for CTOs, CIOs, founders, and operations leaders who need enterprise systems to move at founder speed.</p>
              <div className="hero-actions">
                <MagneticLink className="btn primary" href="#contact">Schedule demo <CalendarDays size={18} /></MagneticLink>
                <MagneticLink className="btn secondary" href="#services">Explore systems <ArrowRight size={18} /></MagneticLink>
              </div>
            </div>

            <div className="command-center" data-reveal>
              <div className="screen-top">
                <Logo mode="light" />
                <span className="live-dot">Live stack</span>
              </div>
              <div className="orbit-panel">
                <svg className="pipeline-map" viewBox="0 0 500 360" aria-hidden="true">
                  <path className="pipe pipe-a" d="M45 80 C130 28 197 94 250 180 C310 276 394 272 458 206" />
                  <path className="pipe pipe-b" d="M42 268 C122 238 155 168 250 180 C337 191 370 94 458 92" />
                  <path className="pipe pipe-c" d="M250 24 L250 336" />
                </svg>
                <div className="quantum-core"><Zap size={28} /><span>Q</span></div>
                {['AI', 'RPA', 'DATA', 'CLOUD', 'SUPPORT', 'BOT'].map((item, index) => (
                  <span className={`orbit-node node-${index + 1}`} key={item}>{item}</span>
                ))}
              </div>
              <div className="metric-rail">
                <div><AnimatedNumber value={40} suffix="%" /><span>Manual effort reduced</span></div>
                <div><AnimatedNumber value={24} suffix="/7" /><span>Support coverage</span></div>
                <div><AnimatedNumber value={6} suffix=" wks" /><span>Pilot to value</span></div>
              </div>
            </div>
          </div>
          <div className="acceleration-sequence" data-reveal>
            {['Signal captured', 'Workflow mapped', 'Automation deployed', 'Systems accelerating'].map((item, index) => (
              <div className="sequence-step" key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
          <div className="velocity-strip" aria-hidden="true">
            <div className="ticker-track">
              {[...['AI automation', 'Cloud transformation', 'Enterprise software', 'Process mining', 'Predictive analytics', 'Voice bots'], ...['AI automation', 'Cloud transformation', 'Enterprise software', 'Process mining', 'Predictive analytics', 'Voice bots']].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}
            </div>
          </div>
        </section>

        <section className="section intro-band">
          <div className="section-head" data-reveal>
            <p className="kicker"><span></span> Tech-driven solutions</p>
            <h2>Enterprise technology that turns operational drag into measurable momentum.</h2>
          </div>
          <div className="promise-grid">
            {valueCards.map(([title, text]) => (
              <article className="promise-card" data-reveal key={title}>
                <Check size={20} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-head split" data-reveal>
            <div>
              <p className="kicker"><span></span> Our services overview</p>
              <h2>AI, cloud, automation, and product engineering under one operating rhythm.</h2>
            </div>
            <p>Quantum Global delivers AI automations, chatbots, voice assistants, custom development, tech support, data platforms, RPA integration, predictive analytics, and digitized processes for scalable impact.</p>
          </div>

          <div className="service-lab" data-reveal>
            <div className="service-list" role="tablist" aria-label="Quantum Global services" ref={serviceListRef}>
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <button
                    className={activeService === index ? 'active' : ''}
                    onClick={() => selectService(index)}
                    key={service.title}
                    role="tab"
                    aria-selected={activeService === index}
                    ref={(node) => { serviceButtonRefs.current[index] = node; }}
                  >
                    <Icon size={18} />
                    <span>{service.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="service-detail">
              <div className="service-icon"><ActiveIcon size={34} /></div>
              <p className="label">Selected capability</p>
              <h3>{active.title}</h3>
              <p>{active.text}</p>
              <div className="deployment-flow">
                {['Discover', 'Prototype', 'Deploy', 'Optimize'].map((step) => <span key={step}>{step}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="dark-section" id="approach">
          <div className="section-head" data-reveal>
            <p className="kicker"><span></span> Unlocking business value</p>
            <h2>From bottleneck discovery to intelligent systems that keep improving.</h2>
          </div>
          <div className="capability-track">
            {capabilities.map(([title, text], index) => (
              <article className="capability" data-reveal key={title}>
                <span className="cap-num">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="forward-panel" data-reveal>
            <div>
              <p className="label">Founder-grade execution</p>
              <h3>Senior enterprise thinking with startup velocity.</h3>
              <p>Built by operators with advanced US and Canada academic backgrounds and deep enterprise technology experience.</p>
            </div>
            <div className="signal-board">
              <span>Strategy</span><span>Architecture</span><span>Delivery</span><span>Adoption</span>
            </div>
          </div>
        </section>

        <section className="section proof" id="proof">
          <div className="section-head split" data-reveal>
            <div>
              <p className="kicker"><span></span> Client love</p>
              <h2>Reliable enough for enterprise teams. Fast enough for ambitious operators.</h2>
            </div>
            <p>Use these as demo testimonials now, then swap in approved client quotes when Quantum Global is ready to disclose names.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial" data-reveal key={item.name}>
                <Sparkles size={18} />
                <p>{item.quote}</p>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section faq" id="faq">
          <div className="section-head" data-reveal>
            <p className="kicker"><span></span> FAQs</p>
            <h2>Clear answers for technical buyers and operating leaders.</h2>
          </div>
          <div className="faq-list" data-reveal>
            {faqs.map(([question, answer], index) => (
              <button className={`faq-item ${activeFaq === index ? 'open' : ''}`} onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} key={question}>
                <span>{question}</span>
                <ChevronDown size={20} />
                <p>{answer}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="cta-inner" data-reveal>
            <p className="kicker"><span></span> Ready to automate?</p>
            <h2>Let's have a call together.</h2>
            <p>Book a call, request an AI audit, email the founders, download a deck, or schedule a technical demo.</p>
            <div className="cta-actions">
              <MagneticLink className="btn primary" href="mailto:founders@quantumglobal.in">Email founders <Mail size={18} /></MagneticLink>
              <MagneticLink className="btn secondary" href="#">Download deck <Download size={18} /></MagneticLink>
              <MagneticLink className="btn ghost" href="#request-audit" onClick={openAudit}>Request audit <ShieldCheck size={18} /></MagneticLink>
            </div>
          </div>
        </section>
      </main>
      <AuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
