import {useEffect, useState, type FormEvent, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, MotionConfig, useReducedMotion} from 'framer-motion';
import {Braces, Code2, Database, Download, ExternalLink, Github, GraduationCap, Image, Layers3, Linkedin, Mail, Menu, Moon, Send, Sparkles, Sun, Terminal, UserRound, Wrench, X} from 'lucide-react';
import {education, interests, journey, profile, projects, roles, skills, statistics, type Project} from './content';
import './style.css';

const sections = ['Home','About','Skills','Projects','Experience','Education','Contact'];
const sectionId = (name: string) => name.toLowerCase();

function SocialLinks() {
  return <div className="socials">
    <a aria-label="GitHub" href={profile.github}><Github size={19}/></a>
    <a aria-label="LinkedIn" href={profile.linkedin}><Linkedin size={19}/></a>
  </div>;
}

function Header() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';}
    catch {return 'dark';}
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101019' : '#f7f6fc');
    try {localStorage.setItem('portfolio-theme', theme);} catch { /* Theme still applies to this visit. */ }
  }, [theme]);
  useEffect(() => {
    const update = () => {
      const elements = sections.map(name => document.getElementById(sectionId(name)));
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = atBottom ? elements.at(-1) : elements.findLast(el => el && el.getBoundingClientRect().top <= 130);
      setActive(current?.id ?? 'home');
    };
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    return () => {window.removeEventListener('scroll', update); window.removeEventListener('resize', update);};
  }, []);
  return <header className="site-header">
    <div className="shell header-inner">
      <a className="brand" href="#home" aria-label={profile.name}><span>NL</span><b>Nilakshana</b></a>
      <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        {sections.map(name => <a key={name} href={'#'+sectionId(name)} aria-current={active === sectionId(name) ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="icon-button hamburger" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="main-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </div>
  </header>;
}

function TypingRole() {
  const reduced = useReducedMotion();
  const [role, setRole] = useState(0);
  const [letters, setLetters] = useState(roles[0].length);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (reduced) return;
    const word = roles[role];
    const endpoint = deleting ? letters === 0 : letters === word.length;
    const timer = window.setTimeout(() => {
      if (endpoint && deleting) {setRole((role+1)%roles.length); setDeleting(false);}
      else if (endpoint) setDeleting(true);
      else setLetters(letters + (deleting ? -1 : 1));
    }, endpoint ? (deleting ? 280 : 2100) : (deleting ? 35 : 66));
    return () => window.clearTimeout(timer);
  }, [role, letters, deleting, reduced]);
  return <p className="type-line" aria-hidden="true">{reduced ? roles[0] : roles[role].slice(0,letters)}<span className="cursor"/></p>;
}

function Hero() {
  return <section id="home" className="hero" aria-labelledby="hero-title">
    <div className="hero-grid shell">
      <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.45}}>
        <p className="eyebrow"><span/> University of Moratuwa · Sri Lanka</p>
        <h1 id="hero-title">Hi, I’m Nilakshana <em>Ledsumikanthan</em></h1>
        <p className="profession">Aspiring Software Engineer <span>·</span> Full-Stack Developer <span>·</span> IT Undergraduate</p>
        <TypingRole/>
        <div className="intro">
          <p>I’m an Information Technology undergraduate at the University of Moratuwa, passionate about building impactful digital solutions through software engineering, modern web technologies, and creative problem-solving.</p>
          <p>I enjoy transforming ideas into functional, user-friendly applications while continuously exploring new technologies and improving my development skills.</p>
        </div>
        <div className="actions">
          <a className="button primary" href="#projects">View My Projects</a>
          {profile.cvUrl ? <a className="button" href={profile.cvUrl} download><Download size={16}/> Download CV</a> :
            <button className="button" disabled title="CV file has not been added"><Download size={16}/> Download CV</button>}
          <a className="button" href="#contact">Contact Me</a>
        </div>
        {!profile.cvUrl && <p className="minor cv-note">CV currently unavailable</p>}
        <SocialLinks/>
      </motion.div>
      <div className="hero-visual">
        <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
        <div className="portrait">
          {profile.photoUrl ? <img src={profile.photoUrl} alt={profile.name} width="520" height="560"/> :
            <div className="portrait-placeholder" role="img" aria-label="Profile image placeholder"><UserRound size={24}/><span>NL</span><small>Profile photo</small></div>}
        </div>
        <span className="visual-badge visual-code" aria-hidden="true"><Code2 size={24}/></span>
        <span className="visual-badge visual-spark" aria-hidden="true"><Sparkles size={21}/></span>
      </div>
    </div>
  </section>;
}

function Section({id,title,children}: {id:string; title:string; children:ReactNode}) {
  return <section className="section shell" id={id} aria-labelledby={id+'-title'}>
    <h2 id={id+'-title'}>{title}</h2>{children}
  </section>;
}

const skillIcons = [Code2, Braces, Database, Wrench];
const projectIcons = [Sparkles, Layers3, Terminal, Code2, Image];

function ProjectCard({project, index}: {project:Project; index:number}) {
  const Icon = projectIcons[index % projectIcons.length];
  return <article className="project-card">
    <div className={'project-image '+project.tone}>
      {project.screenshotUrl ? <img src={project.screenshotUrl} alt={project.name+' screenshot'} loading="lazy" width="720" height="400"/> :
        <div className="project-cover"><div className="cover-icon"><Icon size={34}/></div><span>Screenshot placeholder</span></div>}
    </div>
    <div className="project-copy">
      <div className="project-meta"><span>{project.category}</span>{project.status && <span className="status">{project.status}</span>}</div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {project.features.length > 0 && <details><summary>Project features</summary><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>}
      {project.stack.length > 0 && <ul className="chips" aria-label="Technologies">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>}
      {(project.githubUrl || project.demoUrl) && <div className="project-links">
        {project.githubUrl && <a href={project.githubUrl}><Github size={17}/> Source code</a>}
        {project.demoUrl && <a href={project.demoUrl}><ExternalLink size={17}/> Live demo</a>}
      </div>}
    </div>
  </article>;
}

function Timeline({items}: {items: {title:string;detail:string;date?:string}[]}) {
  return <ol className="timeline">{items.map(item => <li key={item.title}>
    {item.date && <p className="date">{item.date}</p>}
    <h3>{item.title}</h3><p>{item.detail}</p>
  </li>)}</ol>;
}

function Contact() {
  const [status,setStatus] = useState<{kind:'error'|'info'; message:string}>();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? '').trim();
    if (['name','email','subject','message'].some(key => !field(key))) {
      setStatus({kind:'error',message:'Please complete all four fields.'});
      return;
    }
    if (!profile.email) {
      setStatus({kind:'error',message:'This form has no delivery address yet. Please reach out on LinkedIn or GitHub.'});
      return;
    }
    const query = new URLSearchParams({
      subject:field('subject'),
      body:field('message')+'\n\n'+field('name')+'\n'+field('email'),
    }).toString().replace(/\+/g,'%20');
    window.location.href = 'mailto:'+profile.email+'?'+query;
    setStatus({kind:'info',message:'Your message is ready in your email app. Send it from there to complete delivery.'});
  }
  return <Section id="contact" title="Let’s Build Something Together">
    <div className="contact-grid">
      <div>
        <p>I’m always interested in discussing software development opportunities, exciting projects, collaborations, and new ideas.</p>
        <ul className="channels">
          <li><Mail size={18}/>{profile.email ? <a href={'mailto:'+profile.email}>{profile.email}</a> : <span>Email address coming soon</span>}</li>
          <li><Github size={18}/><a href={profile.github}>GitHub</a></li>
          <li><Linkedin size={18}/><a href={profile.linkedin}>LinkedIn</a></li>
        </ul>
      </div>
      <form className="panel form" onSubmit={submit} onChange={() => status && setStatus(undefined)}>
        <div className="field-pair">
          <label>Name<input name="name" autoComplete="name" maxLength={100} required/></label>
          <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
        </div>
        <label>Subject<input name="subject" maxLength={150} required/></label>
        <label>Message<textarea name="message" rows={5} maxLength={2000} required/></label>
        <button className="button primary" type="submit"><Send size={17}/> Send Message</button>
        <p className="minor">{profile.email ? 'Opens your email app.' : 'Message delivery is currently unavailable.'}</p>
        {status && <p className={'form-status '+status.kind} role={status.kind === 'error' ? 'alert' : 'status'}>{status.message}</p>}
      </form>
    </div>
  </Section>;
}

function App() {
  return <MotionConfig reducedMotion="user">
    <a href="#main" className="skip-link">Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1}>
      <Hero/>
      <Section id="about" title="About Me">
        <div className="about-grid">
          <div className="about-copy">
            <p>I’m developing my skills across the full stack, from designing a usable interface to building the APIs and data models behind it. My goal is to grow as a software engineer and contribute to products that solve practical problems.</p>
            <div className="education-callout"><GraduationCap size={23}/><div><strong>B.Sc. (Hons) in Information Technology</strong><p>University of Moratuwa · 2024 – Present</p></div></div>
          </div>
          <div className="panel interests"><h3>Areas of interest</h3><ul className="chips">{interests.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <dl className="stats">{statistics.filter(item => item.value).map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </Section>
      <Section id="skills" title="Technical Skills">
        <div className="skills-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group,index) => {
            const Icon = skillIcons[index];
            return <motion.article key={group.name} className="panel skill" whileHover={{y:-4}}>
              <div className="skill-icon"><Icon size={21}/></div><h3>{group.name}</h3>
              <ul className="chips">{group.items.map(item => <li key={item}>{item}</li>)}</ul>
            </motion.article>;
          })}
        </div>
      </Section>
      <Section id="projects" title="Featured Projects">
        <div className="projects-grid">{projects.map((project,index) => <ProjectCard key={project.name} project={project} index={index}/>)}</div>
      </Section>
      <div className="timeline-grid shell">
        <Section id="experience" title="Experience & Learning Journey"><Timeline items={journey}/></Section>
        <Section id="education" title="Education"><Timeline items={education}/></Section>
      </div>
      <Contact/>
    </main>
    <footer><div className="shell footer-grid">
      <div><strong>{profile.name}</strong><p>IT undergraduate and aspiring software engineer.</p><SocialLinks/></div>
      <nav aria-label="Footer navigation">{sections.map(name => <a key={name} href={'#'+sectionId(name)}>{name}</a>)}</nav>
      <p className="copyright">© {new Date().getFullYear()} {profile.name}</p>
    </div></footer>
  </MotionConfig>;
}

createRoot(document.getElementById('root')!).render(<App/>);
