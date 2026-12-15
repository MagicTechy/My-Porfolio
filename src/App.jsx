import { useEffect, useRef, useState } from 'react'

const sectionPalettes = {
  day: {
    neutral: ['#f1e9dc', '#382d23', '#716455', '#a95046'],
    scrolled: ['#4b372f', '#f2eadc', '#d5c6b8', '#cfb49b'],
    contact: ['#e8dcc9', '#382d23', '#716455', '#8a6852'],
  },
  night: {
    neutral: ['#252320', '#f2eadc', '#c7baaa', '#e2ad74'],
    scrolled: ['#332720', '#f2eadc', '#d0c0b2', '#d6b796'],
    contact: ['#262320', '#f2eadc', '#c7baaa', '#d6b796'],
  },
}

function paintActiveSection(shell, id, nightMode) {
  if (!shell) return
  const palette = sectionPalettes[nightMode ? 'night' : 'day']
  shell.dataset.activeSection = id
  const mainColors = id === 'top' ? palette.neutral : palette.scrolled
  const contactColors = id === 'contact' ? palette.contact : mainColors
  const [pageBackground, pageColor] = mainColors
  shell.style.backgroundColor = pageBackground
  shell.style.color = pageColor
  shell.querySelectorAll('main section[id]').forEach((section) => {
    const chosen = section.id === 'contact' ? contactColors : mainColors
    const [backgroundColor, color, muted, accent] = chosen
    section.style.backgroundColor = backgroundColor
    section.style.color = color
    section.style.setProperty('--section-bg', backgroundColor)
    section.style.setProperty('--section-ink', color)
    section.style.setProperty('--section-muted', muted)
    section.style.setProperty('--section-accent', accent)
    section.classList.toggle('is-current', section.id === id)
  })
  const footer = shell.querySelector('.site-footer')
  if (footer) {
    const footerColors = palette.contact
    const [backgroundColor, color] = footerColors
    footer.style.backgroundColor = backgroundColor
    footer.style.color = color
  }
}
import {
  siCss, siGit, siGithub, siHtml5, siJavascript, siPhp, siPostgresql,
  siPython, siReact, siTailwindcss,
} from 'simple-icons'

const skills = [
  { name: 'Python', level: 70, icon: siPython },
  { name: 'React', level: 90, icon: siReact },
  { name: 'Tailwind CSS', level: 95, icon: siTailwindcss },
  { name: 'JavaScript', level: 90, icon: siJavascript },
  { name: 'PHP', level: 95, icon: siPhp },
  { name: 'HTML5', level: 100, icon: siHtml5 },
  { name: 'CSS3', level: 100, icon: siCss },
  { name: 'SQL', level: 70, icon: siPostgresql },
  { name: 'Git', level: 100, icon: siGit },
  { name: 'GitHub', level: 100, icon: siGithub },
]

const projects = [
  { name: 'Our Rock Limited', type: 'Care and support', url: 'https://ourrocklimited.co.uk/', description: 'A warm, considered website for care services, supported accommodation and children’s homes.', theme: 'care', heroSlides: [
    { image: 'https://ourrocklimited.co.uk/wp-content/themes/our-rock-care-place/assets/life-poster.jpg', video: 'https://videos.pexels.com/video-files/5516401/5516401-uhd_2560_1440_30fps.mp4', eyebrow: 'CARE FOR EVERY STAGE OF LIFE', title: 'A place to belong.', text: 'Care built around each person, at every stage of life.' },
    { image: 'https://ourrocklimited.co.uk/wp-content/themes/our-rock-care-place/assets/life-poster.jpg', eyebrow: 'CHILDREN’S HOMES', title: 'Care to move forward.', text: 'Steady relationships and space to feel at home.' },
    { image: 'https://ourrocklimited.co.uk/wp-content/themes/our-rock-care-place/assets/life-poster.jpg', eyebrow: 'SUPPORTED ACCOMMODATION', title: 'Find your own way.', text: 'A home and guidance for the next step.' },
  ] },
  { name: 'Our Rock Academy', type: 'Education', url: 'https://www.ourrockacademy.co.uk/', description: 'An education website that brings the academy’s learning and support services together.', theme: 'academy', heroSlides: [
    { image: 'https://www.ourrockacademy.co.uk/wp-content/themes/our-rock-academy-theme/assets/hero-students.jpg', eyebrow: 'A SPECIALIST INDEPENDENT SCHOOL', title: 'A place to learn, grow and belong.', text: 'A nurturing school where each young person is known and valued.' },
    { image: 'https://www.ourrockacademy.co.uk/wp-content/themes/our-rock-academy-theme/assets/academy/flint-class.jpg', eyebrow: 'LEARNING AT OUR ROCK', title: 'Every child has a way forward.', text: 'Purposeful learning, supportive relationships and room to grow.' },
  ] },
  { name: 'Oye West Mart Hub', type: 'Online shop', url: 'https://oyewestmarthub.com.ng/', description: 'An online shop designed to make product discovery and everyday shopping straightforward.', theme: 'market', heroSlides: [
    { image: 'https://oyewestmarthub.com.ng/wp-content/themes/oyewest-mart-hub/assets/hero-store-aisle.jpg', eyebrow: 'YOUR NEIGHBOURHOOD SHOP', title: 'Your everyday needs, online.', text: 'Groceries, household needs and personal care from a shop you can count on.' },
    { image: 'https://oyewestmarthub.com.ng/wp-content/themes/oyewest-mart-hub/assets/hero-store-sign.jpg', eyebrow: 'A LOCAL SHOP, MADE SIMPLE', title: 'Everyday essentials, close to home.', text: 'Browse familiar favourites and shop at your own pace.' },
    { image: 'https://oyewestmarthub.com.ng/wp-content/themes/oyewest-mart-hub/assets/hero-mini-mart.jpg', eyebrow: 'DELIVERY IN YOUR AREA', title: 'A simple way to shop.', text: 'Choose your essentials, check out securely and get your order delivered.' },
  ] },
  { name: 'Deviant Stores', type: 'Fashion retail', url: 'https://deviantstores.com.ng/', description: 'A bold storefront for sneakers, clothing and accessories, with a clear route from browsing to shopping.', theme: 'deviant', heroSlides: [
    { image: 'https://cdn.shopify.com/s/files/1/0801/4433/5081/files/Deviant_1.png?v=1784127019', eyebrow: 'PREMIUM FASHION', title: 'Elevate your style.', text: 'Sneakers, clothing and accessories for those who refuse to settle for ordinary.' },
    { image: 'https://cdn.shopify.com/s/files/1/0801/4433/5081/files/Deviant_2.png?v=1784127019', eyebrow: 'NEW ARRIVALS', title: 'Discover the latest collection.', text: 'Fresh picks for a wardrobe with its own point of view.' },
    { image: 'https://cdn.shopify.com/s/files/1/0801/4433/5081/files/Deviant_3.png?v=1784127019', eyebrow: 'NEW SEASON', title: 'A new story starts here.', text: 'Discover what just dropped.' },
  ] },
  { name: 'QuantumLace', type: 'Sneakers and streetwear', url: 'https://quantumlace.com.ng/', description: 'A polished shopping experience for new drops, popular sneaker brands and streetwear.', theme: 'quantum', heroSlides: [
    { image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1920&auto=format&fit=crop', eyebrow: 'FRESH ARRIVAL', title: 'Step into luxury.', text: 'Premium sneakers sourced from the world’s most trusted brands.' },
    { image: 'https://i.pinimg.com/webp/1200x/36/9a/bf/369abf8e825b97ccc90c7308cadac1d2.webp', eyebrow: 'NIKE COLLECTION', title: 'Move with intention.', text: 'Nike Air Max, Jordan, Air Force 1 and more.' },
    { image: 'https://i.pinimg.com/webp/1200x/a3/7f/67/a37f672d2450ea71b25f6c73c22044df.webp', eyebrow: 'TRENDING NOW', title: 'New Balance. New energy.', text: 'The silhouettes everyone is reaching for right now.' },
    { image: 'https://i.pinimg.com/webp/1200x/93/91/37/939137168bcc76ffeba4fe9bd294dd22.webp', eyebrow: 'STREETWEAR EDIT', title: 'Street. Elevated.', text: 'Culture defining sneakers at your fingertips.' },
  ] },
]

const servicePages = [
  { name: 'Frontend websites', detail: 'A custom React website for your business, shaped around the people you want to reach. I plan the page flow, build the responsive interface and make the important next steps easy to find.', includes: ['A clear page structure and content hierarchy', 'Responsive layouts for phone, tablet and desktop', 'Contact paths, calls to action and useful page details', 'A polished handoff ready for your hosting'], tags: ['React', 'Tailwind CSS', 'JavaScript'] },
  { name: 'WordPress websites', detail: 'A WordPress site that gives your business a polished presence and makes everyday content updates straightforward after launch.', includes: ['Pages arranged around your services', 'A custom visual style that fits your brand', 'Responsive layouts and accessible page patterns', 'Editable content in the WordPress dashboard'], tags: ['WordPress', 'PHP', 'Content editing'] },
  { name: 'Online shops', detail: 'A focused shopping experience that helps customers find the right product, understand the details and move through checkout with confidence.', includes: ['Product and category page structure', 'Clear product details and shopping paths', 'Responsive browsing for mobile customers', 'A considered route from product page to checkout'], tags: ['Product pages', 'Store structure', 'Mobile shopping'] },
  { name: 'Website refresh', detail: 'A thoughtful update for an existing website that feels dated, confusing or difficult to use. We can improve the structure and visual experience while keeping the useful parts of your site.', includes: ['A review of the current pages and priorities', 'A clearer visual hierarchy and page flow', 'Responsive improvements across screen sizes', 'Updated calls to action and contact paths'], tags: ['Structure', 'Visual refresh', 'Responsive design'] },
]

const faqs = [
  { question: 'What kind of websites do you build?', answer: 'I build business websites, WordPress websites, online shops and custom frontend experiences.' },
  { question: 'Can I update my website after it launches?', answer: 'Yes. WordPress projects can be set up so you can edit everyday page content from the dashboard.' },
  { question: 'Will my website work well on mobile?', answer: 'Yes. I design and build for phones, tablets and desktop screens, with layouts that adapt to each size.' },
  { question: 'Can you improve a website I already have?', answer: 'Yes. I can refresh the structure, update the design and improve how the existing site works across devices.' },
  { question: 'How do we get started?', answer: 'Send a short note about your business, what you need and any useful links. I will reply by email so we can work through the details.' },
]
const heroPhrases = ['Frontend Developer', 'Website Specialist', 'WordPress Developer', 'React Developer', 'Web Designer & Developer']

function SectionHeading({ title, description }) {
  return <div className="section-heading">
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
}

function ThemeToggle({ nightMode, onToggleTheme, className = '' }) {
  return <button className={`theme-toggle ${className}`} type="button" aria-label={nightMode ? 'Switch to day mode' : 'Switch to night mode'} title={nightMode ? 'Switch to day mode' : 'Switch to night mode'} aria-pressed={nightMode} onClick={onToggleTheme}>
    {nightMode ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13.1A8.8 8.8 0 0 1 10.9 3.1 8.8 8.8 0 1 0 20.9 13.1Z" /></svg>}
  </button>
}

function Header({ activeSection, nightMode, onToggleTheme, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [['Work', '#projects'], ['About', '#about'], ['Skills', '#skills'], ['Services', '#services'], ['Certifications', '#certifications'], ['FAQs', '#faqs']]
  return <header className="site-header">
    <div className="wrap header-inner">
      <a href="#top" className="brand">Oluwatosin Itsekure</a>
      <div className="header-controls">
        <ThemeToggle className="mobile-theme-toggle" nightMode={nightMode} onToggleTheme={onToggleTheme} />
        <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="primary-navigation" className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} aria-current={activeSection === href.slice(1) ? 'location' : undefined} onClick={() => { setMenuOpen(false); onNavigate(href.slice(1)) }}>{label}</a>)}
        <ThemeToggle className="desktop-theme-toggle" nightMode={nightMode} onToggleTheme={onToggleTheme} />
        <a className="nav-contact" href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined} onClick={() => { setMenuOpen(false); onNavigate('contact') }}>Let’s talk</a>
      </nav>
    </div>
  </header>
}

function ScrollProgress() {
  const progressRef = useRef(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const distance = document.documentElement.scrollHeight - window.innerHeight
        const progress = distance > 0 ? window.scrollY / distance : 0
        progressRef.current?.style.setProperty('--scroll-progress', `${Math.min(1, Math.max(0, progress))}`)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
}

function useTypingLine(lines) {
  const [typed, setTyped] = useState('')
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(lines[0])
      return undefined
    }
    let lineIndex = 0
    let character = 0
    let removing = false
    let delay = 85
    let timer
    const tick = () => {
      const line = lines[lineIndex]
      if (!removing) {
        character += 1
        setTyped(line.slice(0, character))
        if (character === line.length) {
          removing = true
          delay = 1450
        } else delay = 76
      } else {
        character -= 1
        setTyped(line.slice(0, character))
        if (character === 0) {
          removing = false
          lineIndex = (lineIndex + 1) % lines.length
          delay = 340
        } else delay = 34
      }
      timer = window.setTimeout(tick, delay)
    }
    timer = window.setTimeout(tick, delay)
    return () => window.clearTimeout(timer)
  }, [lines])
  return typed
}

function Hero() {
  const heroRef = useRef(null)
  const typed = useTypingLine(heroPhrases)
  function moveHeroPointer(event) {
    if (event.pointerType !== 'mouse' || !heroRef.current) return
    const box = heroRef.current.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - .5
    const y = (event.clientY - box.top) / box.height - .5
    heroRef.current.style.setProperty('--orb-x', `${x * 76}px`)
    heroRef.current.style.setProperty('--orb-y', `${y * 58}px`)
    heroRef.current.style.setProperty('--orb-hue', `${Math.round((x + 0.5) * 165 - (y + 0.5) * 75)}deg`)
    heroRef.current.style.setProperty('--hero-cursor-x', `${event.clientX - box.left}px`)
    heroRef.current.style.setProperty('--hero-cursor-y', `${event.clientY - box.top}px`)
    heroRef.current.classList.add('hero-pointer-active')
  }
  function resetHeroPointer() {
    if (!heroRef.current) return
    heroRef.current.style.setProperty('--orb-x', '0px')
    heroRef.current.style.setProperty('--orb-y', '0px')
    heroRef.current.style.setProperty('--orb-hue', '0deg')
    heroRef.current.classList.remove('hero-pointer-active')
  }
  return <section ref={heroRef} id="top" className="hero" onPointerMove={moveHeroPointer} onPointerLeave={resetHeroPointer}>
    <div className="hero-cursor" aria-hidden="true" />
    <a className="hero-side-github" href="https://github.com/MagicTechy" target="_blank" rel="noreferrer" aria-label="Oluwatosin on GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg></a>
    <a className="hero-side-email" href="mailto:itsekureo@gmail.com">itsekureo@gmail.com</a>
    <div className="wrap hero-inner">
      <div className="hero-copy">
        <h1 className="hero-title"><span className="hero-static-line">Hi, I’m Oluwatosin.</span><span className="hero-role-line"><span className="hero-role-label">I’m a</span><span className="hero-rotating-line" aria-hidden="true">{typed}<span className="typing-caret" /></span></span></h1>
        <span className="visually-hidden">Hi, I’m Oluwatosin, a frontend and WordPress developer.</span>
        <p className="hero-promise">I create websites that help businesses look credible, explain what they offer and make it easy for the right people to take action. From a custom React experience to a flexible WordPress site, I care about the details that make a website clear and comfortable to use.</p>
        <div className="hero-actions"><a href="#projects" className="button button-gold">Explore my work</a><a href="#contact" className="button button-light-outline">Get in touch</a></div>
      </div>
      <div className="hero-portrait-wrap">
        <div className="hero-orb" aria-hidden="true" />
        <img className="hero-portrait" src="/images/portrait-cutout.png" alt="Oluwatosin Itsekure" fetchPriority="high" />
      </div>
    </div>
  </section>
}

function About() {
  return <section id="about" className="section about-section">
    <div className="wrap">
      <SectionHeading title="About me" description="A little about how I work and what matters in every project." />
      <div className="about-grid">
        <div className="about-image-wrap"><span className="about-ring" aria-hidden="true" /><img src="/images/portrait-primary.jpg" alt="Oluwatosin in a tailored beige suit" loading="lazy" /></div>
        <div className="about-copy">
          <h3>I make the web<br /><span className="accent-text">work beautifully.</span></h3>
          <p>I’m Oluwatosin, a frontend and WordPress developer who turns ideas into websites that feel clear, considered and easy to use. I bring thoughtful design and dependable development together, from the first layout to the details people notice as they move through a page.</p>
          <p>My work spans business websites, online shops and education platforms. I care about making every experience feel right on a phone, a laptop and everywhere in between.</p>
          <div className="about-links"><a href="https://github.com/MagicTechy" target="_blank" rel="noreferrer">Explore my GitHub</a><a href="mailto:itsekureo@gmail.com">Email me</a></div>
        </div>
      </div>
    </div>
  </section>
}

function Skills() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: .2 })
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])
  return <section ref={sectionRef} id="skills" className={`section skills-section ${visible ? 'is-visible' : ''}`}>
    <div className="wrap">
      <SectionHeading title="My skills" description="The tools I use to design and build clear, dependable websites." />
      <div className="skills-grid">{skills.map((skill) => <div className="skill-card" key={skill.name}>
        <div className="skill-top"><span className="skill-brand" aria-hidden="true" style={{ color: `#${skill.icon.hex}` }}><svg viewBox="0 0 24 24"><path d={skill.icon.path} /></svg></span><span className="skill-name">{skill.name}</span><span className="skill-value">{skill.level}%</span></div>
        <div className="skill-track" role="meter" aria-label={`${skill.name} skill level`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={skill.level}><span style={{ width: `${skill.level}%` }} /></div>
      </div>)}</div>
    </div>
  </section>
}

function Services() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState('next')
  const selected = servicePages[active]
  function selectService(index) {
    if (index === active) return
    setDirection(index > active ? 'next' : 'previous')
    setActive(index)
  }
  return <section id="services" className="section services-section">
    <div className="wrap">
      <SectionHeading title="How I can help" description="Choose the kind of support your business needs." />
      <div className="service-selector" role="tablist" aria-label="Website services">
        {servicePages.map((service, index) => <button key={service.name} type="button" role="tab" id={`service-tab-${index}`} aria-selected={active === index} aria-controls="service-panel" onClick={() => selectService(index)}>{service.name}</button>)}
      </div>
      <div key={selected.name} id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${active}`} className={`service-panel slide-in-${direction}`}>
        <h3>{selected.name}</h3><p>{selected.detail}</p>
        <div className="service-includes"><h4>What this can include</h4><ul>{selected.includes.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <div className="service-tags">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a href="#contact" className="service-contact">Talk about this service</a>
      </div>
    </div>
  </section>
}

function ProjectHeroPreview({ project }) {
  const [slideIndex, setSlideIndex] = useState(0)
  const slides = project.heroSlides
  useEffect(() => {
    if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => setSlideIndex((current) => (current + 1) % slides.length), 4800)
    return () => window.clearInterval(timer)
  }, [project.name, slides.length])
  const slide = slides[slideIndex]
  return <div className={`website-preview project-hero-preview tone-${project.theme}`} aria-label={`${project.name} homepage hero preview`}>
    <div className="project-browser-bar" aria-hidden="true"><span className="browser-dots"><i /><i /><i /></span><span className="browser-address">{new URL(project.url).hostname.replace(/^www\./, '')}</span><span className="preview-live-label">Homepage</span></div>
    <div className="project-hero-stage" key={`${project.name}-${slideIndex}`}>
      {slide.video ? <video className="project-hero-image" src={slide.video} poster={slide.image} autoPlay loop muted playsInline aria-hidden="true" /> : <img className="project-hero-image" src={slide.image} alt="" loading={slideIndex === 0 ? 'eager' : 'lazy'} />}
      <div className="project-hero-copy"><span>{slide.eyebrow}</span><h4>{slide.title}</h4><p>{slide.text}</p></div>
    </div>
    {slides.length > 1 && <div className="project-hero-dots" role="group" aria-label={`${project.name} hero slides`}>
      {slides.map((item, itemIndex) => <button key={item.title} type="button" aria-label={`Show ${item.title}`} aria-current={itemIndex === slideIndex ? 'true' : undefined} onClick={() => setSlideIndex(itemIndex)} />)}
    </div>}
  </div>
}

function Projects() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState('next')
  const touchStart = useRef(null)
  const project = projects[index]
  function selectProject(next) {
    const nextIndex = (next + projects.length) % projects.length
    if (nextIndex === index) return
    setDirection(nextIndex > index || (index === projects.length - 1 && nextIndex === 0) ? 'next' : 'previous')
    setIndex(nextIndex)
  }
  return <section id="projects" className="section projects-section">
    <div className="wrap">
      <SectionHeading title="Selected projects" description="A look at the homepage of each project." />
      <div className="project-carousel" onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }} onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance = event.changedTouches[0].clientX - touchStart.current
        if (Math.abs(distance) > 45) selectProject(index + (distance < 0 ? 1 : -1))
        touchStart.current = null
      }}>
        <article key={project.name} className={`project-slide slide-in-${direction}`} aria-live="polite">
          <ProjectHeroPreview project={project} />
          <div className="project-info"><h3>{project.name}</h3><p className="project-description">{project.description}</p><a href={project.url} target="_blank" rel="noreferrer" className="project-visit">Visit website</a></div>
        </article>
        <div className="project-controls"><button type="button" onClick={() => selectProject(index - 1)}>Previous project</button><div className="project-dots" role="group" aria-label="Choose a project">{projects.map((item, itemIndex) => <button key={item.name} type="button" aria-label={`Show ${item.name}`} aria-current={itemIndex === index ? 'true' : undefined} onClick={() => selectProject(itemIndex)} />)}</div><button type="button" onClick={() => selectProject(index + 1)}>Next project</button></div>
      </div>
      <a href="https://github.com/MagicTechy" target="_blank" rel="noreferrer" className="github-link"><span className="github-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={siGithub.path} /></svg></span>See more on GitHub</a>
    </div>
  </section>
}

function FAQs() {
  return <section id="faqs" className="section faqs-section">
    <div className="wrap">
      <SectionHeading title="Frequently asked questions" description="A few useful details before we get started." />
      <div className="faq-list">{faqs.map((faq) => <details className="faq-item" key={faq.question}><summary>{faq.question}<span aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div>
    </div>
  </section>
}

function Certifications() {
  const certifications = [
    { title: 'SheCodes Plus', detail: 'Web development', date: 'May 18, 2024', image: '/images/certifications/shecodes-plus.png', alt: 'SheCodes Plus Certificate of Achievement for Web Development' },
    { title: 'Introduction to Web Development', detail: 'SheCodes workshop', date: 'March 26, 2024', image: '/images/certifications/web-development.png', alt: 'SheCodes Introduction to Web Development certificate' },
    { title: 'Introduction to Coding', detail: 'SheCodes workshop', date: 'March 21, 2024', image: '/images/certifications/coding-introduction.png', alt: 'SheCodes Introduction to Coding certificate' },
  ]
  return <section id="certifications" className="section certifications-section">
    <div className="wrap">
      <SectionHeading title="Certifications" description="Professional learning and credentials." />
      <div className="certification-grid">{certifications.map((certification) => <article className="certification-card" key={certification.title}>
        <a href={certification.image} target="_blank" rel="noreferrer" className="certification-image-link" aria-label={`View ${certification.title} certificate`}><img src={certification.image} alt={certification.alt} loading="lazy" /></a>
        <div className="certification-info"><p>{certification.date}</p><h3>{certification.title}</h3><span>{certification.detail}</span></div>
      </article>)}</div>
    </div>
  </section>
}

function Contact() {
  const [formStatus, setFormStatus] = useState('idle')

  async function sendEnquiry(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())
    setFormStatus('sending')
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 12000)

    try {
      const response = await fetch('https://formsubmit.co/ajax/itsekureo@gmail.com', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...values,
          _subject: `Portfolio enquiry from ${values.name}`,
        }),
      })
      const result = await response.json()
      if (!response.ok || result.success === false) throw new Error('Enquiry was not accepted')
      form.reset()
      setFormStatus('success')
    } catch {
      setFormStatus('error')
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  return <section id="contact" className="contact-section">
    <div className="wrap">
      <SectionHeading title="Let’s make something useful." description="Tell me what you are working on and I’ll get back to you by email." />
      <div className="contact-flourish" aria-hidden="true">
        <svg viewBox="0 0 520 96" role="presentation">
          <path className="flourish-halo" d="M12 56h112c24 0 30-38 54-38s30 60 54 60 30-44 54-44 30 24 54 24h158" />
          <path className="flourish-line" d="M12 56h112c24 0 30-38 54-38s30 60 54 60 30-44 54-44 30 24 54 24h158" />
          <path className="flourish-accent" d="M284 58h54c24 0 30-24 54-24h160" />
          <circle className="flourish-node" cx="12" cy="56" r="5" />
          <circle className="flourish-node flourish-node-end" cx="508" cy="34" r="5" />
        </svg>
      </div>
      <div className="contact-inner">
        <div className="contact-copy">
          <p>Have a website in mind? Tell me what you are building and I’ll get back to you.</p>
          <div className="contact-socials">
            <a href="mailto:itsekureo@gmail.com" className="contact-icon-link" aria-label="Email Oluwatosin" title="Email Oluwatosin"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg></a>
            <a href="https://github.com/MagicTechy" target="_blank" rel="noreferrer" className="contact-icon-link contact-github-icon" aria-label="Oluwatosin on GitHub" title="Oluwatosin on GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={sendEnquiry}>
          <h3>Tell me about your project</h3>
          <input type="text" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" className="form-honeypot" />
          <div className="contact-fields"><label>Your name<input required name="name" autoComplete="name" placeholder="Your name" /></label>
          <label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label></div>
          <label>What would you like to build?<textarea required name="message" rows="4" placeholder="A few details about your project" /></label>
          <button type="submit" className="button button-gold" disabled={formStatus === 'sending'}>{formStatus === 'sending' ? 'Sending…' : 'Send your enquiry'}</button>
          <p className="form-note" role="status" aria-live="polite">
            {formStatus === 'success' ? 'Thank you. Your enquiry has been sent.' : formStatus === 'error' ? <>The form service did not respond. Your message was not confirmed. Please try again or email <a href="mailto:itsekureo@gmail.com">itsekureo@gmail.com</a>.</> : 'Your enquiry will be sent directly from this page.'}
          </p>
        </form>
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="site-footer"><div className="wrap footer-inner"><a href="#top" className="footer-brand">Oluwatosin Itsekure</a><span>Clear, useful websites for businesses ready to grow.</span><div><a href="https://github.com/MagicTechy" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:itsekureo@gmail.com">Email</a></div><small>© {new Date().getFullYear()} Oluwatosin Itsekure</small></div></footer>
}

export default function App() {
  const shellRef = useRef(null)
  const [activeSection, setActiveSection] = useState('top')
  const [nightMode, setNightMode] = useState(() => typeof window !== 'undefined' && window.localStorage.getItem('portfolio-theme') === 'night')
  useEffect(() => {
    const shell = shellRef.current
    if (!shell) return undefined
    const sections = [...shell.querySelectorAll('main section[id]')]
    let pointerSection = null
    const trackSectionPointer = (event) => {
      if (event.pointerType !== 'mouse') return
      const card = event.target.closest('.skill-card, .service-panel, .certification-card, .faq-item, .website-preview')
      if (pointerSection && pointerSection !== card) pointerSection.classList.remove('mouse-active')
      pointerSection = card
      if (!card) return
      const bounds = card.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width
      const y = (event.clientY - bounds.top) / bounds.height
      card.style.setProperty('--card-tilt-x', `${(0.5 - y) * 3}deg`)
      card.style.setProperty('--card-tilt-y', `${(x - 0.5) * 3}deg`)
      card.classList.add('mouse-active')
    }
    const clearSectionPointer = () => {
      pointerSection?.classList.remove('mouse-active')
      pointerSection?.style.removeProperty('--card-tilt-x')
      pointerSection?.style.removeProperty('--card-tilt-y')
      pointerSection = null
    }
    const activateSection = (current) => {
      if (!current) return
      paintActiveSection(shell, current.id, nightMode)
      setActiveSection(current.id)
    }
    const updateActiveSection = () => {
      const pointElement = document.elementFromPoint(window.innerWidth / 2, window.innerHeight * .46)
      const atMarker = pointElement?.closest('main section[id]')
      if (atMarker && shell.contains(atMarker)) {
        activateSection(atMarker)
        return
      }
      const marker = window.innerHeight * .46
      const current = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= marker && bounds.bottom > marker
      }) ?? sections.reduce((nearest, section) => Math.abs(section.getBoundingClientRect().top - marker) < Math.abs(nearest.getBoundingClientRect().top - marker) ? section : nearest, sections[0])
      activateSection(current)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting))
    }, { rootMargin: '0px 0px -12% 0px', threshold: .02 })
    sections.forEach((section) => observer.observe(section))
    shell.addEventListener('pointermove', trackSectionPointer, { passive: true })
    shell.addEventListener('pointerleave', clearSectionPointer)
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      observer.disconnect()
      shell.removeEventListener('pointermove', trackSectionPointer)
      shell.removeEventListener('pointerleave', clearSectionPointer)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [nightMode])
  useEffect(() => {
    shellRef.current?.classList.toggle('night-mode', nightMode)
    paintActiveSection(shellRef.current, activeSection, nightMode)
    window.localStorage.setItem('portfolio-theme', nightMode ? 'night' : 'day')
  }, [nightMode, activeSection])
  return <div ref={shellRef} className="site-shell" data-active-section={activeSection}>
    <a className="skip-link" href="#main">Skip to content</a>
    <ScrollProgress />
    <Header activeSection={activeSection} nightMode={nightMode} onToggleTheme={() => setNightMode((mode) => !mode)} onNavigate={(section) => {
      if (shellRef.current) {
        paintActiveSection(shellRef.current, section, nightMode)
      }
      setActiveSection(section)
    }} />
    <main id="main"><Hero /><Projects /><About /><Skills /><Services /><Certifications /><FAQs /><Contact /></main>
    <Footer />
  </div>
}
