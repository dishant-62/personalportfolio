import { ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import type { ReactNode } from "react";
import { athletics, campus, currentFocus, education, experience, profile, projects } from "@/lib/content";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Background", href: "#background" },
  { label: "Campus", href: "#campus" },
  { label: "Contact", href: "#contact" },
];

function SectionHeading({ id, index, eyebrow, title, note }: { id: string; index: string; eyebrow: string; title: ReactNode; note?: string }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{index} / {eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className={`project-card project-card-${project.number}`}>
      <div className="project-card-top">
        <span>{project.number} / {project.category}</span>
        <span className="project-mark" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </div>
      <h3>{project.name}</h3>
      <p className="project-summary">{project.summary}</p>
      <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
      <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
    </article>
  );
}

function SocialLinks() {
  const links = [
    { label: "LinkedIn", href: profile.linkedin, icon: <Linkedin size={14} /> },
    { label: "GitHub", href: profile.github, icon: <Github size={14} /> },
  ].filter((link) => link.href);

  if (!links.length) return null;

  return (
    <div className="footer-socials">
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
          {link.icon}{link.label}<ArrowUpRight size={12} />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
          <span className="wordmark-mark">DR</span><span>{profile.name}</span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <span className="header-location"><i />{profile.location}</span>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot" /> AI ENGINEER / GENERATIVE AI</p>
          <h1 id="hero-title">Building<br />useful <span className="serif-italic">things.</span></h1>
          <p className="hero-intro">
            I’m {profile.name}, an AI engineer and {profile.role} at GSK building
            generative AI, agentic systems and cloud automation for enterprise teams.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore selected work <ArrowDownRight size={15} /></a>
            <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={14} /></a>
          </div>
          <div className="hero-meta"><span>{profile.location.toUpperCase()}</span><span>ECE → DATA → IMPACT</span></div>
        </div>

        <div className="hero-visual" aria-label="Illustration of connected data systems">
          <div className="visual-topline"><span>FIELD NOTES — 01</span><span>DATA / AI / SYSTEMS</span></div>
          <svg className="system-art" viewBox="0 0 600 500" role="img" aria-labelledby="system-art-title">
            <title id="system-art-title">Connected systems moving data toward useful outcomes</title>
            <defs>
              <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#a9aa9d" opacity=".45" />
              </pattern>
              <linearGradient id="lineGradient" x1="0" x2="1">
                <stop offset="0" stopColor="#b9b6aa" stopOpacity=".15" />
                <stop offset=".55" stopColor="#426a5c" stopOpacity=".8" />
                <stop offset="1" stopColor="#c6a56a" stopOpacity=".3" />
              </linearGradient>
            </defs>
            <rect width="600" height="500" fill="url(#grid)" />
            <g fill="none" stroke="url(#lineGradient)" strokeWidth="1.2">
              <path d="M25 92h116q30 0 30 30v78q0 30 30 30h95" />
              <path d="M24 173h75q30 0 30 30v68q0 30 30 30h137" />
              <path d="M24 369h115q30 0 30-30v-24q0-30 30-30h97" />
              <path d="M24 430h137q30 0 30-30v-28q0-30 30-30h105" />
              <path d="M296 230h86q30 0 30-30v-69q0-30 30-30h130" />
              <path d="M296 255h154q30 0 30-30v-10q0-30 30-30h61" />
              <path d="M296 299h118q30 0 30 30v29q0 30 30 30h97" />
              <path d="M296 342h83q30 0 30 30v31q0 30 30 30h132" />
            </g>
            <circle cx="296" cy="275" r="79" fill="#e9e8df" stroke="#d5d3c9" />
            <circle cx="296" cy="275" r="59" fill="#f7f6f0" stroke="#d2d2c7" />
            <circle cx="296" cy="275" r="45" fill="none" stroke="#426a5c" strokeDasharray="2 5" />
            <text x="296" y="267" textAnchor="middle" className="art-small">CONNECT</text>
            <text x="296" y="289" textAnchor="middle" className="art-core">DATA → IMPACT</text>
            <g className="diagram-label">
              <text x="25" y="76">01 — INGEST</text><text x="25" y="157">02 — TRANSFORM</text>
              <text x="25" y="410">03 — ORCHESTRATE</text><text x="432" y="81">SYSTEMS</text>
              <text x="474" y="166">PEOPLE</text><text x="455" y="424">POSSIBILITY</text>
            </g>
            <circle className="orbit" cx="296" cy="275" r="105" />
          </svg>
          <div className="visual-caption"><span>ENGINEERING WITH THE END IN MIND</span><span>FIG. 01</span></div>
        </div>
        <a href="#work" className="scroll-cue"><span>SELECTED WORK BELOW</span><ArrowDownRight size={14} /></a>
      </section>

      <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
        <SectionHeading
          id="work-title"
          index="01"
          eyebrow="SELECTED WORK"
          title={<>Useful tools.<br /><span className="serif-italic">Real-world questions.</span></>}
          note="Selected enterprise AI, cloud automation and personal projects, from problem-solving through implementation."
        />
        <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
        <p className="work-note"><span>SELECTED PROJECTS</span><span>Enterprise contributions and personal builds, presented by scope.</span></p>
      </section>

      <section className="experience-section section-wrap" id="experience" aria-labelledby="experience-title">
        <SectionHeading
          id="experience-title"
          index="02"
          eyebrow="IN PRACTICE"
          title={<>Building inside<br /><span className="serif-italic">a big system.</span></>}
          note={`${profile.company} · ${profile.location}`}
        />
        <div className="experience-panel">
          <div className="experience-date"><span>26 AUGUST</span><span>2024 — PRESENT</span><div /></div>
          <div className="experience-main">
            <div className="experience-title-row">
              <div><p className="eyebrow">{profile.company}</p><h3>{profile.role}</h3></div>
              <span className="current-badge"><i /> CURRENT ROLE</span>
            </div>
            <p className="experience-summary">Delivering generative AI solutions, cloud automation and full-stack applications for enterprise teams.</p>
            <div className="experience-tags">{experience.focus.map((item) => <span key={item}>{item}</span>)}</div>
            <ul className="experience-contributions">{experience.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="experience-awards">
              <span className="detail-label">RECOGNITION</span>
              <p>{experience.bronzeAwards} Bronze Awards <i /> {experience.aheadTogetherAwards} Ahead Together Award <i /> 3rd place, GSK Databricks AI Hackathon</p>
            </div>
          </div>
        </div>
      </section>

      <section className="background-section section-wrap" id="background" aria-labelledby="background-title">
        <SectionHeading
          id="background-title"
          index="03"
          eyebrow="THE FOUNDATION"
          title={<>Grounded in fundamentals.<br /><span className="serif-italic">Open to what’s next.</span></>}
          note="An engineering education, a strong academic base, and a habit of looking beyond the obvious answer."
        />
        <div className="education-list">
          <article className="education-item">
            <span className="education-kind">ENGINEERING</span>
            <div><h3>{education.degree}</h3><p>{education.school}</p></div>
            <strong>{education.cgpa}<small> CGPA</small></strong>
          </article>
          <article className="education-item">
            <span className="education-kind">SCHOOL</span>
            <div><h3>{education.secondarySchool}</h3><p>Class XII <b>{education.classXII}</b><i /> Class X <b>{education.classX}</b></p></div>
            <span className="education-stamp">JNV</span>
          </article>
        </div>
      </section>

      <section className="campus-section section-wrap" id="campus" aria-labelledby="campus-title">
        <SectionHeading
          id="campus-title"
          index="04"
          eyebrow="PEOPLE & PERSPECTIVE"
          title={<>The work is bigger<br /><span className="serif-italic">than the workday.</span></>}
          note="Campus leadership, big event energy, and a competitive streak that started well before my first job."
        />
        <div className="campus-grid">
          <article className="campus-feature">
            <span className="detail-label">CAMPUS LEADERSHIP</span>
            <h3>{campus.role}</h3>
            <p>Helped raise approximately <strong>₹25 lakh</strong> in sponsorships in one year.</p>
            <div className="campus-event"><span>A STANDOUT EVENT</span><strong>{campus.event}</strong></div>
          </article>
          <article className="athletics-card">
            <span className="detail-label">SPORT / THE DISCIPLINE TRAVELS</span>
            {athletics.map((item, index) => (
              <div className="athletics-item" key={item.detail}>
                <span>0{index + 1}</span><div><small>{item.level}</small><strong>{item.detail}</strong></div><ArrowRight size={15} />
              </div>
            ))}
          </article>
        </div>
      </section>

      <section className="now-section section-wrap" id="contact" aria-labelledby="contact-title">
        <div className="now-top"><p className="eyebrow">05 / GET IN TOUCH</p><span><i /> BENGALURU, INDIA</span></div>
        <div className="now-content">
          <h2 id="contact-title">Let’s build<br /><span className="serif-italic">what’s next.</span></h2>
          <div>
            <p>Interested in discussing AI engineering, enterprise applications or a new opportunity? Get in touch.</p>
            <div className="contact-actions">
              <a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={14} /></a>
              <a href={profile.resume} target="_blank" rel="noreferrer">View resume (PDF)<ArrowUpRight size={14} /></a>
            </div>
            <div className="focus-tags">{currentFocus.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
        </div>
        <div className="now-bottom"><span>{profile.location.toUpperCase()}</span><span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span><a href="#top">BACK TO TOP <ArrowUpRight size={13} /></a></div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top"><span className="wordmark-mark">DR</span><span>{profile.name}</span></a>
        <span>ENGINEERING, WITH THE END IN MIND.</span>
        <SocialLinks />
      </footer>
    </main>
  );
}
