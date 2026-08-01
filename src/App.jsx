import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, List, PaperPlaneTilt, X } from '@phosphor-icons/react'

const services = [
  ['Web Scraping Systems', 'Reliable crawlers for dynamic sites, authenticated flows, pagination, and structured output.', 'Python / Scrapy / Playwright'],
  ['Workflow Automation', 'Connected workflows that remove repetitive work while keeping human review where it matters.', 'n8n / Make / Python'],
  ['Data Pipelines', 'Collection, validation, enrichment, and delivery designed around how your team uses data.', 'PostgreSQL / Redis / ETL'],
  ['Web Applications', 'Focused internal tools that make complex automations easy to run and maintain.', 'React / FastAPI / Node.js'],
]

const studies = [
  {
    title: 'Commerce Intelligence Pipeline',
    type: 'Data extraction and market monitoring',
    copy: 'A resilient collection system for pricing, inventory, and catalog changes across high-volume retail sources.',
    result: 'Manual checks replaced by scheduled, structured data.',
    stack: 'Python / Playwright / PostgreSQL',
    image: 'https://picsum.photos/seed/commerce-data-pipeline/1400/900',
  },
  {
    title: 'Lead Research Engine',
    type: 'Web research and enrichment',
    copy: 'A workflow that discovers, verifies, enriches, and routes qualified company records for review.',
    result: 'A repeatable research loop with clean handoffs.',
    stack: 'n8n / Python / APIs',
    image: 'https://picsum.photos/seed/lead-research-engine/1200/900',
  },
  {
    title: 'Operations Control Layer',
    type: 'Automation and orchestration',
    copy: 'A focused interface for running jobs, reviewing exceptions, and monitoring critical automations.',
    result: 'One clear place to operate every workflow.',
    stack: 'React / FastAPI / Redis',
    image: 'https://picsum.photos/seed/operations-control-layer/1200/900',
  },
]

const experience = [
  ['2022 - NOW', 'Independent Specialist', 'Architecture, delivery, and ownership of automation systems from first request to production.'],
  ['2020 - 2022', 'Senior Automation Engineer', 'Browser workflows, integrations, observability, and reliable data operations.'],
  ['2018 - 2020', 'Full-stack Developer', 'Web platforms, internal tools, APIs, and data-driven interfaces.'],
]

const testimonials = [
  ['SOL turned an unreliable manual process into a system our team can actually trust and operate.', 'Mariam Khalid', 'Operations Lead, Northstar Commerce'],
  ['The scraper handled the awkward edge cases, and the handover was unusually clear for a technical project.', 'Elliot Mercer', 'Founder, Relay Research'],
  ['Fast communication, careful engineering, and a result that removed repetitive work every week.', 'Hassan Raza', 'Product Director, Metric Foundry'],
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.62, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ index, label }) {
  return <div className="section-label"><strong>{index}</strong><span>/ 07</span><span>{label}</span></div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['01', 'Home', 'top'], ['02', 'Systems', 'work'], ['03', 'Services', 'services'], ['04', 'About', 'experience'], ['05', 'Contact', 'contact']]
  return (
    <header className="rail">
      <a className="brand" href="#top" aria-label="SOL home">S<span>/</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
        {open ? <X size={22} /> : <List size={22} />}
      </button>
      <nav className="rail-nav" aria-label="Primary navigation">
        {links.map(([number, label, id]) => <a key={id} href={`#${id}`}><span>{number}</span>{label}</a>)}
      </nav>
      <a className="rail-cta" href="#contact"><span>Start</span><ArrowUpRight size={18} /></a>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            {links.map(([, label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  return (
    <section className="hero" id="top">
      <motion.div className="hero-log" initial={reduce ? false : { opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}>
        <div className="log-head"><span>system.log</span><strong>live run</strong></div>
        <pre>{`[12:41:02]  CONNECTING TO TARGET
[12:41:03]  INITIALIZING BROWSER CONTEXT
[12:41:04]  NAVIGATING TO SOURCE
[12:41:06]  WAITING FOR SELECTORS
[12:41:07]  EXTRACTING STRUCTURED DATA
[12:41:12]  VALIDATING OUTPUT
[12:41:18]  TASK COMPLETE`}</pre>
      </motion.div>
      <motion.div className="hero-media" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <img src="/hero-automation.png" alt="Industrial server cabling" fetchPriority="high" />
      </motion.div>
      <motion.div className="hero-statement" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .14 }}>
        <h1>Make the boring work <em>disappear.</em></h1>
        <div className="hero-meta"><span>Automation & Web Scraping</span><span>Playwright / Python / Data</span></div>
      </motion.div>
      <motion.a className="hero-action" href="#contact" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
        <span>Start a project</span><ArrowRight size={24} />
      </motion.a>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section services-section">
      <SectionLabel index="02" label="Services" />
      <div className="services-layout">
        <Reveal className="services-title">
          <h2>Technical depth.<br /><em>Practical outcomes.</em></h2>
          <img src="/industrial-switches.png" alt="Industrial selector switches and network cabling" loading="lazy" />
        </Reveal>
        <div className="service-index">
          {services.map(([title, copy, stack], index) => (
            <Reveal className="service-row" key={title} delay={index * .05}>
              <strong className="row-number">0{index + 1}</strong>
              <div><h3>{title}</h3><p>{copy}</p></div>
              <code>{stack}</code>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="section work-section">
      <SectionLabel index="03" label="Case studies" />
      <Reveal><h2>Selected systems</h2></Reveal>
      <div className="project-grid">
        {studies.map((study, index) => (
          <Reveal className={`project project-${index + 1}`} key={study.title}>
            <div className="project-media"><img src={study.image} alt="Monochrome technical project detail" loading="lazy" /></div>
            <div className="project-copy">
              <span>{study.type}</span>
              <h3>{study.title}</h3>
              <p>{study.copy}</p>
              <strong>{study.result}</strong>
              <div className="project-foot"><code>{study.stack}</code><ArrowUpRight size={20} /></div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <SectionLabel index="04" label="Experience" />
      <Reveal className="experience-head"><h2>Built from both sides<br />of the stack.</h2><p>Think in systems. Ship in increments.</p></Reveal>
      <div className="experience-grid">
        {experience.map(([years, role, copy], index) => (
          <Reveal className="experience-item" key={role} delay={index * .06}>
            <time>{years}</time><h3>{role}</h3><span className="commit-line" /><p>{copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Process() {
  const items = [
    ['Map the Workflow', 'Find the bottleneck, inputs, edge cases, and the right human review points.', 'selector.map'],
    ['Build the Smallest Loop', 'Prove the core job with representative data, visible logs, and clean output.', 'loop.run()'],
    ['Harden and Hand Over', 'Add recovery, monitoring, documentation, and room for the system to grow.', 'status: ready'],
  ]
  return (
    <section className="section process-section">
      <SectionLabel index="05" label="Process" />
      <Reveal><h2>From problem to production.</h2></Reveal>
      <div className="process-grid">
        {items.map(([title, copy, artifact], index) => (
          <Reveal className="process-item" key={title} delay={index * .07}>
            <strong>0{index + 1}</strong><span className="signal" /><h3>{title}</h3><p>{copy}</p><code>{`>_ ${artifact}`}</code>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Reviews() {
  const [active, setActive] = useState(0)
  const [quote, name, role] = testimonials[active]
  const move = (dir) => setActive((active + dir + testimonials.length) % testimonials.length)
  return (
    <section id="reviews" className="section reviews-section">
      <SectionLabel index="06" label="Client notes" />
      <div className="review-layout">
        <div className="review-main">
          <span className="quote-mark">“</span>
          <AnimatePresence mode="wait">
            <motion.blockquote key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{quote}</motion.blockquote>
          </AnimatePresence>
          <div className="review-meta"><div><strong>{name}</strong><span>{role}</span></div><div className="review-controls"><button onClick={() => move(-1)} aria-label="Previous review"><ArrowLeft size={20} /></button><button onClick={() => move(1)} aria-label="Next review"><ArrowRight size={20} /></button></div></div>
        </div>
        <div className="review-image"><img src="/control-operator.png" alt="Technician operating an industrial control panel" loading="lazy" /></div>
      </div>
    </section>
  )
}

function Contact() {
  const [state, setState] = useState('idle')
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const email = 'hello@sol.dev'
  const submit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next = {}
    if (!data.get('name')?.trim()) next.name = 'Please add your name.'
    if (!/^\S+@\S+\.\S+$/.test(data.get('email'))) next.email = 'Enter a valid email address.'
    if (!data.get('project')?.trim()) next.project = 'Tell me a little about the project.'
    setErrors(next)
    if (Object.keys(next).length) return
    setState('sending')
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('project')}\n\nReply to: ${data.get('email')}`)
    window.setTimeout(() => { setState('sent'); window.location.href = `mailto:${email}?subject=${subject}&body=${body}` }, 650)
  }
  const copy = async () => { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1600) }
  return (
    <section id="contact" className="section contact-section">
      <SectionLabel index="07" label="Contact" />
      <div className="contact-layout">
        <Reveal className="contact-copy"><span className="prompt">&gt;_</span><h2>What should<br /><em>run without you?</em></h2><p>Share the workflow, source, or bottleneck. I’ll reply with the clearest next step.</p><button className="copy-email" onClick={copy}>{copied ? <Check size={18} /> : <Copy size={18} />}{email}</button></Reveal>
        <Reveal className="form-area" delay={.08}>
          <form onSubmit={submit} noValidate>
            <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" placeholder="Your name" aria-invalid={Boolean(errors.name)} />{errors.name && <span className="error">{errors.name}</span>}</div>
            <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" placeholder="you@company.com" aria-invalid={Boolean(errors.email)} />{errors.email && <span className="error">{errors.email}</span>}</div>
            <div className="field"><label htmlFor="project">Project</label><textarea id="project" name="project" rows="5" placeholder="What should be automated or collected?" aria-invalid={Boolean(errors.project)} />{errors.project && <span className="error">{errors.project}</span>}</div>
            <button className="submit" type="submit" disabled={state === 'sending'}><span>{state === 'sending' ? 'Submitting...' : state === 'sent' ? 'Email ready' : 'Send brief'}</span>{state === 'sent' ? <Check size={20} /> : <PaperPlaneTilt size={20} />}</button>
            {state === 'sent' && <p className="form-status" role="status">Your email app should be open with the brief filled in.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return <footer><a className="brand" href="#top">S<span>/</span></a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:hello@sol.dev">hello@sol.dev</a><span>© {new Date().getFullYear()} SOL</span></footer>
}

export default function App() {
  return <div className="app"><Header /><main><Hero /><Services /><Work /><Experience /><Process /><Reviews /><Contact /></main><Footer /></div>
}
