import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate sections fade-in
      gsap.utils.toArray(".section").forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        });
      });

      // Home animation
      gsap.from(".home-title", { y: 48, opacity: 0, duration: 1.1, ease: "power4.out" });
      gsap.from(".home-subtitle", { y: 28, opacity: 0, duration: 1, delay: 0.25, ease: "power3.out" });
      gsap.from(".home-btn", {
        opacity: 0,
        scale: 0.88,
        stagger: 0.15,
        delay: 0.5,
        duration: 0.7,
        ease: "expo.out",
      });

      // Work & Projects card reveal
      const cards = gsap.utils.toArray(".work-card");
      gsap.from(cards, {
        opacity: 0,
        y: 36,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: "#work",
          start: "top 75%",
        },
      });

      // Active nav link highlighting (animated underline)
      const sections = gsap.utils.toArray('section[id]');
      sections.forEach((sec) => {
        const id = sec.getAttribute('id');
        const link = document.querySelector(`header a[href="#${id}"]`);
        if (!link) return;
        ScrollTrigger.create({
          trigger: sec,
          start: "top center",
          end: "bottom center",
          onEnter: () => link.classList.add('active-underline'),
          onEnterBack: () => link.classList.add('active-underline'),
          onLeave: () => link.classList.remove('active-underline'),
          onLeaveBack: () => link.classList.remove('active-underline'),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-slate-950 via-fuchsia-950 to-slate-950 text-white scroll-smooth">
      {/* ===== NAVBAR ===== */}
      <header className="fixed top-0 w-full bg-slate-900/60 backdrop-blur border-b border-slate-800/60 z-50">
        <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-fuchsia-400 via-rose-300 to-teal-300 bg-clip-text text-transparent">Rudransh<span className="opacity-90">.</span></h1>
          <ul className="flex gap-6 text-sm">
            <li><a href="#home" className="nav-link opacity-80 hover:opacity-100 transition-colors">Home</a></li>
            <li><a href="#about" className="nav-link opacity-80 hover:opacity-100 transition-colors">About</a></li>
            <li><a href="#work" className="nav-link opacity-80 hover:opacity-100 transition-colors">Work</a></li>
            <li><a href="#contact" className="nav-link opacity-80 hover:opacity-100 transition-colors">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* ===== HOME ===== */}
      <section
        id="home"
        className="section relative overflow-hidden h-screen flex flex-col justify-center items-center text-center px-6"
      >
        {/* animated gradient layer */}
        <div aria-hidden className="hero-blob -z-10 pointer-events-none" />
        <h1 className="home-title text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-white via-indigo-200 to-slate-300 bg-clip-text text-transparent">
          Hi, I’m <span className="text-indigo-400">Rudransh Yerekar</span>
        </h1>
        <p className="home-subtitle mt-4 text-lg md:text-2xl text-slate-300/90">
          Java Full-Stack Developer | React | Spring Boot | MySQL
        </p>
        <div className="mt-8 flex gap-4">
          <a
            href="#work"
            className="home-btn px-6 py-3 rounded-xl bg-gradient-to-r from-fuchsia-500 to-teal-400 hover:from-fuchsia-400 hover:to-teal-300 transition shadow-[0_0_30px_-12px_rgba(217,70,239,0.6)] ring-1 ring-fuchsia-300/30"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="home-btn px-6 py-3 rounded-xl border border-slate-600 hover:border-slate-300 transition bg-slate-900/40 backdrop-blur ring-1 ring-white/5"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="section min-h-screen flex flex-col justify-center px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-slate-300 leading-relaxed mb-6">
          Results-driven Software Engineer with hands-on experience in enterprise-grade software,
          websites, and mobile apps. Skilled at leveraging AI tools and automation platforms to build
          end-to-end projects. Strong background in Electronics & Telecommunication and Full-Stack
          Development.
        </p>

        <h3 className="text-xl font-semibold mb-2">Education</h3>
        <p className="mb-6">
          B.Tech in Electronics & Telecommunication Engineering — GH Raisoni College of Engineering
          and Management (2020–2024) | 8.35 CGPA
        </p>

        <h3 className="text-xl font-semibold mb-2">Skills</h3>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-slate-300">
          <li>Java</li>
          <li>Spring Boot</li>
          <li>Hibernate</li>
          <li>JSP</li>
          <li>MySQL</li>
          <li>React.js</li>
          <li>JavaScript</li>
          <li>HTML & CSS</li>
          <li>Python</li>
          <li>Docker</li>
          <li>GitHub</li>
          <li>Problem-Solving</li>
        </ul>
      </section>

      {/* ===== WORK ===== */}
      <section id="work" className="section min-h-screen px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Work Experience</h2>
        <div className="space-y-8">
          <div className="work-card p-6 rounded-2xl bg-slate-900/50 border border-slate-800/70 hover:border-indigo-500/50 transition-colors shadow-[0_10px_30px_-15px_rgba(2,8,23,0.9)] hover:shadow-[0_10px_40px_-10px_rgba(99,102,241,0.35)] hover:-translate-y-0.5 duration-300">
            <h3 className="text-xl font-semibold">Software Intern - RBrickks Technology, Pune</h3>
            <p className="text-slate-400 text-sm">(May 2025 – Present)</p>
            <ul className="list-disc list-inside text-slate-300 mt-2 space-y-1">
              <li>Developed a desktop application to process and analyze bulk .sph test files.</li>
              <li>Implemented smart filtering options for refined data analysis.</li>
              <li>Automated Excel report generation including test results and failure analysis.</li>
              <li>Designed interactive charts and failure distribution graphs.</li>
            </ul>
          </div>

          <div className="work-card p-6 rounded-2xl bg-slate-900/50 border border-slate-800/70 hover:border-fuchsia-500/50 transition-colors shadow-[0_10px_30px_-15px_rgba(2,8,23,0.9)] hover:shadow-[0_10px_40px_-10px_rgba(217,70,239,0.35)] hover:-translate-y-0.5 duration-300">
            <h3 className="text-xl font-semibold">Software Intern - PhoenixGen Systems Pvt. Ltd.</h3>
            <p className="text-slate-400 text-sm">(May 2024 – Mar 2025)</p>
            <ul className="list-disc list-inside text-slate-300 mt-2 space-y-1">
              <li>Developed and integrated GenAI models using Docker containers and Flutterflow.</li>
              <li>Enhanced performance: reduced app load times by 40% and boosted engagement by 25%.</li>
              <li>Optimized Docker images (−35% size, +performance).</li>
            </ul>
          </div>
        </div>

        <h2 className="text-3xl font-bold mt-16 mb-6">Projects</h2>
        <div className="space-y-8">
          <div className="work-card p-6 rounded-2xl bg-slate-900/50 border border-slate-800/70 hover:border-sky-500/50 transition-colors shadow-[0_10px_30px_-15px_rgba(2,8,23,0.9)] hover:shadow-[0_10px_40px_-10px_rgba(56,189,248,0.35)] hover:-translate-y-0.5 duration-300">
            <h3 className="text-xl font-semibold">URL Shortener Web Application</h3>
            <p className="text-slate-400 text-sm">(July 2024 – Aug 2024)</p>
            <ul className="list-disc list-inside text-slate-300 mt-2 space-y-1">
              <li>Built using Spring Boot, REST APIs, and MySQL with Hibernate.</li>
              <li>Implemented unique short code generation and URL redirection.</li>
              <li>Tested APIs using Postman with HTTP 302 responses.</li>
            </ul>
          </div>

          <div className="work-card p-6 rounded-2xl bg-slate-900/50 border border-slate-800/70 hover:border-emerald-500/50 transition-colors shadow-[0_10px_30px_-15px_rgba(2,8,23,0.9)] hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.35)] hover:-translate-y-0.5 duration-300">
            <h3 className="text-xl font-semibold">Student Database Management System</h3>
            <p className="text-slate-400 text-sm">(Jun 2023 – Dec 2023)</p>
            <ul className="list-disc list-inside text-slate-300 mt-2 space-y-1">
              <li>Developed for student registration and data management.</li>
              <li>Secure SQL database schema ensuring integrity and optimized queries.</li>
              <li>Java backend integrated with simple HTML/CSS frontend.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="section min-h-screen flex flex-col justify-center px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-4 text-slate-300">Let’s connect and build something great 🚀</p>
        <ul className="space-y-2 text-slate-300">
          <li>📱 +91 9422183258</li>
          <li>✉️ rudranshyerekar45@gmail.com</li>
          <li>
            🔗 <a href="http://www.linkedin.com/in/rudransh-yerekar-0ba16a216/" className="text-indigo-400 hover:underline">LinkedIn</a>
          </li>
          <li>
            💻 <a href="https://github.com/rudranshyerekar" className="text-indigo-400 hover:underline">GitHub</a>
          </li>
        </ul>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="text-center py-6 text-slate-500 text-sm border-t border-slate-800">
        © {new Date().getFullYear()} Rudransh Yerekar. All rights reserved.
      </footer>
    </div>
  );
}
