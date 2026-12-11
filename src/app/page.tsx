"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { Menu, ArrowUpRight } from "lucide-react";
import { FILTERS, projects, skills, achievements } from "./data";

const NAV = ["About", "Skills", "Projects", "Experience", "Achievements", "Contact"];
const EMAIL = "alaasekiou21@gmail.com";
const H2 = "font-serif text-3xl md:text-4xl mb-8";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=Portfolio contact&body=${encodeURIComponent(body)}`;
  }

  const links = NAV.map((n) => (
    <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sm text-muted hover:text-mint">{n}</a>
  ));

  return (
    <div id="home">
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#home" className="font-serif text-2xl text-mint">Alaa Sekiou<span className="text-pink">.</span></a>
          <nav className="hidden md:flex gap-8">{links}</nav>
          <button className="md:hidden btn !p-2.5" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Menu size={18} /></button>
        </div>
        {open && <nav className="md:hidden flex flex-col gap-4 px-6 py-6 border-t border-line bg-low">{links}</nav>}
      </header>

      <main>
        <section className="border-b border-line">
          <div className="wrap grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6 items-start">
              <span className="rounded-sm bg-pink-bg px-3 py-1 font-mono text-xs uppercase">AI Engineering • Full-Stack • Algiers</span>
              <h1 className="font-serif text-4xl md:text-6xl">AI Engineer &amp; <em className="text-mint">Full-Stack</em> Developer</h1>
              <p className="text-lg text-muted max-w-prose">Master 2 student in Intelligent Computer Systems at USTHB, working on data science, intelligent systems and reliable software.</p>
              <div className="flex flex-wrap gap-4">
                <a href="#projects" className="btn btn-main">Explore Projects</a>
                <a href="/resume.pdf" download className="btn">Download Resume</a>
              </div>
            </div>
            <div className="lg:col-span-5 w-full max-w-sm mx-auto lg:mr-0 card">
              <Image src="/profile.png" alt="Portrait of Alaa Sekiou" width={400} height={500} priority className="w-full aspect-[4/5] object-cover object-top rounded-xl" />
              <p className="font-mono text-xs text-muted">M2 SII • USTHB ALGIERS</p>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-line bg-low">
          <div className="wrap grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className={H2}>About Me</h2>
              <p className="text-lg text-muted">I turn complex ideas into scalable applications, combining data analysis, machine learning and software engineering. I am interested in interdisciplinary research, complex-systems modelling and socio-environmental challenges.</p>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold">Education — USTHB, Algiers</h3>
              <ul className="text-muted space-y-2">
                <li>Master 2, Intelligent Computer Systems (2026 – present)</li>
                <li>Master 1, Artificial Intelligence (2025 – 2026)</li>
                <li>Licence, Intelligent Systems and Software Engineering (2022 – 2025)</li>
              </ul>
              <p className="text-muted">Arabic (native) • French (fluent) • English (fluent)</p>
            </div>
          </div>
        </section>

        <section id="skills" className="border-b border-line">
          <div className="wrap">
            <h2 className={H2}>Technical Stack</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {skills.map(([title, list]) => (
                <div key={title} className="card">
                  <h3 className="text-xl font-semibold border-b border-line pb-3">{title}</h3>
                  <div className="flex flex-wrap gap-2">{list.map((s) => <span key={s} className="tag">{s}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="border-b border-line bg-low">
          <div className="wrap">
            <h2 className={H2}>Projects</h2>
            <div className="flex flex-wrap gap-2 mb-8">
              {FILTERS.map((f) => (
                <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`btn !px-4 !py-2 ${filter === f ? "btn-main" : ""}`}>{f}</button>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.filter((p) => filter === "All" || p.category === filter).map((p) => (
                <article key={p.title} className="card justify-between hover:border-mint">
                  <div className="flex justify-between gap-3 font-mono text-[11px] text-pink uppercase">
                    <span>{p.category}</span><span>{p.status}</span>
                  </div>
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="text-muted grow">{p.desc}</p>
                  <footer className="flex flex-wrap justify-between gap-3 border-t border-line pt-4">
                    <span className="font-mono text-[11px] text-muted">{p.stack}</span>
                    <span className="flex gap-4 text-sm text-mint">
                      {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">GitHub <ArrowUpRight size={14} /></a>}
                      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">{p.live.endsWith("releases") ? "Release" : "Live"} <ArrowUpRight size={14} /></a>}
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="border-b border-line">
          <div className="wrap grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <h2 className={H2}>Experience</h2>
              <article className="card">
                <h3 className="text-xl font-semibold">Software Engineer Intern</h3>
                <p className="text-mint">Banque Nationale d’Algérie (BNA)</p>
                <p className="font-mono text-xs text-pink">JAN 2025 — JUN 2025</p>
                <ul className="list-disc pl-5 text-muted space-y-2">
                  <li>Gathered requirements from users and analysed business processes.</li>
                  <li>Built a C#/.NET desktop application for international guarantees, used by 200+ employees.</li>
                  <li>Structured and validated business data, then tested and debugged features.</li>
                </ul>
              </article>
            </div>
            <div id="achievements" className="lg:col-span-7">
              <h2 className={H2}>Achievements &amp; Leadership</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {achievements.map(([t, d]) => (
                  <article key={t} className="card"><h3 className="font-semibold">{t}</h3><p className="text-sm text-muted">{d}</p></article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-low">
          <div className="wrap grid lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4 items-start">
              <h2 className="font-serif text-3xl md:text-4xl">Let’s build something <em className="text-mint">thoughtful</em> together.</h2>
              <p className="text-muted">Open to internships, research collaborations and AI or full-stack opportunities.</p>
              <a href={`mailto:${EMAIL}`} className="hover:text-mint">{EMAIL}</a>
              <a href="https://github.com/alaasek" className="hover:text-mint">github.com/alaasek</a>
              <a href="https://www.linkedin.com/in/sekiou-alaa-4057b8267/" className="hover:text-mint">LinkedIn — Alaa Sekiou</a>
            </div>
            <form onSubmit={send} className="card">
              <input name="name" required placeholder="Your name" aria-label="Name" className="field" />
              <input name="email" type="email" required placeholder="you@email.com" aria-label="Email" className="field" />
              <textarea name="message" required rows={4} placeholder="Tell me about the opportunity or project..." aria-label="Message" className="field resize-none" />
              <button className="btn btn-main self-end">Send Message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between font-mono text-xs text-muted">
          <p>© 2026 Alaa Sekiou</p><a href="#home" className="text-mint">Back to Top</a>
        </div>
      </footer>
    </div>
  );
}
