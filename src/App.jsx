import React, { useState, useEffect } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FiMenu, FiX } from "react-icons/fi";
import { BsMoonStars, BsArrowUp } from "react-icons/bs";
import {
  SiPython,
  SiJavascript,
  SiTensorflow,
  SiPytorch,
  SiReact,
  SiMongodb,
} from "react-icons/si";

/* ===== Certificate Images (match your folder) ===== */
import certNPTEL from "./assets/certificates/nptel_ml.png";
import certBits from "./assets/certificates/bits_networking.jpg";
import certDeloitte from "./assets/certificates/deloitte.jpg";
import certTata from "./assets/certificates/tata_genai.jpg";
import certBHU from "./assets/certificates/Certificate_page-0001.jpg";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "edu-exp", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [eduTab, setEduTab] = useState("education");
  const [showBrand, setShowBrand] = useState(false);
  const [success, setSuccess] = useState(false);

  // 🔹 Smooth scroll with offset so navbar doesn't cover the section heading
  const handleNavClick = (id) => {
    setMenuOpen(false);
    setActiveNav(id);

    const el = document.getElementById(id);
    if (el) {
      const HEADER_OFFSET = 96; // ~pt-24 (24 * 4px)
      const rect = el.getBoundingClientRect();
      const y = rect.top + window.scrollY - HEADER_OFFSET;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowTop(scrollY > 300);
      setShowBrand(scrollY > 120);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: rect.top + window.scrollY };
      });

      const current = offsets
        .filter((o) => o.top <= scrollY + 150)
        .sort((a, b) => b.top - a.top)[0];

      if (current && current.id !== activeNav) {
        setActiveNav(current.id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeNav]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // CONTACT FORM SUBMIT HANDLER (Web3Forms)
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      const data = await res.json();

      if (data.success) {
        form.reset();
        setSuccess(true);
      } else {
        console.error("Web3Forms Error:", data);
        alert("Something went wrong. Please try again later.");
      }
    } catch (err) {
      console.error("Submit Error:", err);
      alert("Network error. Please try again later.");
    }
  };

  return (
    <LayoutGroup>
      {/* NOTE: overflow-x-hidden only (NOT overflow-hidden) so vertical scroll works */}
      <div className="min-h-screen bg-space text-slate-100 relative overflow-x-hidden">
        {/* ======= CYBERTRON GRID BACKGROUND ======= */}
        <div className="tf-grid" />
        {/* Energon orbs */}
        <div className="tf-energon tf-energon-left" />
        <div className="tf-energon tf-energon-right" />
        {/* floating “circuit” particles */}
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="tf-particle"
            style={{
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              animationDelay: `${Math.random() * 8}s`,
              transform: `scale(${0.4 + Math.random() * 1.5})`,
            }}
          />
        ))}

        {/* NAVBAR (now FIXED so it never scrolls away) */}
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/80 bg-nav/80 backdrop-blur-xl tf-nav-shadow">
          <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
            {/* LEFT: animated name target */}
            <div className="flex-1 flex items-center">
              {showBrand && (
                <motion.span
                  layoutId="brand-name"
                  layout
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                  className="hidden md:inline-block text-sm font-semibold text-sky-200"
                >
                  Kavyansh Kapoor
                </motion.span>
              )}
            </div>

            {/* CENTER: Desktop Nav */}
            <div className="hidden md:flex gap-6 text-xs md:text-sm">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative pb-1 transition-colors tf-nav-item ${
                    activeNav === item.id
                      ? "text-sky-300"
                      : "text-slate-200 hover:text-sky-300"
                  }`}
                >
                  {item.label}
                  <span
                    className={`tf-nav-underline ${
                      activeNav === item.id
                        ? "w-full opacity-100"
                        : "w-0 opacity-0"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* RIGHT: social icons + mobile menu */}
            <div className="flex-1 flex items-center justify-end gap-3">
              <div className="hidden md:flex items-center gap-4 ml-6 text-[18px] text-slate-300">
                <a
                  href="https://www.linkedin.com/in/kavyansh-kapoor-a8052028a/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-400 transition-colors"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://github.com/Kavix28"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-400 transition-colors"
                >
                  <FaGithub />
                </a>
                <button className="p-2 rounded-full bg-slate-900 border border-slate-700 text-amber-300 hover:border-sky-500 transition-colors">
                  <BsMoonStars size={14} />
                </button>
              </div>

              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 rounded-md border border-slate-700 text-slate-200 hover:bg-slate-900"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
              </button>
            </div>
          </nav>

          {/* Mobile nav */}
          {menuOpen && (
            <div className="md:hidden border-t border-slate-800 bg-nav/95">
              <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-3 text-xs">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-1 rounded-full border tf-chip ${
                      activeNav === item.id
                        ? "bg-sky-500/15 border-sky-400 text-sky-200"
                        : "bg-slate-900/80 border-slate-700 text-slate-100"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* MAIN CONTENT (note pt-24 to clear fixed navbar height) */}
        <main className="relative max-w-6xl mx-auto px-4 pt-24 pb-10 space-y-20">
          {/* HERO */}
          <motion.section
            id="home"
            className="grid md:grid-cols-[1.6fr,1.1fr] gap-10 items-center pt-4"
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Left text */}
            <div className="space-y-6">
              <p className="text-[11px] md:text-xs uppercase tracking-[0.26em] text-sky-300/90">
                ML Enthusiast • Data Analyst • Lifelong Learner
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-50 tf-title">
                Hello, I&apos;m{" "}
                {!showBrand && (
                  <motion.span
                    layoutId="brand-name"
                    layout
                    transition={{ duration: 0.9, ease: "easeInOut" }}
                    className="text-sky-400 inline-block tf-title-accent"
                  >
                    Kavyansh Kapoor
                  </motion.span>
                )}
              </h1>

              <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
                A Computer Science engineer from VIT Bhopal,{" "}
                <span className="text-sky-300">
                  transforming complex datasets into intelligent systems
                </span>{" "}
                — from computer vision pipelines to optimization-driven models.
              </p>

              <div className="flex flex-wrap gap-2 text-[11px] md:text-xs">
                <span className="tf-pill tf-pill-primary">
                  ⚡ Transforming Data
                </span>
                <span className="tf-pill">📊 Analytics & ML</span>
                <span className="tf-pill">🤖 GenAI & RAG</span>
              </div>

              <div className="flex flex-wrap gap-4 pt-2 text-sm">
                <a
                  href="#projects"
                  className="tf-primary-btn inline-flex items-center justify-center px-6 py-2 rounded-full text-sm font-semibold text-slate-950 shadow-lg"
                >
                  View My Projects
                </a>
                <a
                  href="#contact"
                  className="tf-ghost-btn inline-flex items-center justify-center px-6 py-2 rounded-full text-sm font-semibold"
                >
                  Get In Touch
                </a>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 pt-4 text-xs md:text-sm">
                <HeroStat label="Projects" value="6+" />
                <HeroStat label="Certificates" value="5" />
                <HeroStat label="Research Papers" value="1" />
              </div>
            </div>

            {/* Right hero “Transformers frame” */}
            <motion.div
              className="tf-hero-frame"
              variants={cardVariants}
              initial="hidden"
              animate="show"
            >
              <div className="tf-hero-inner">
                <div className="tf-avatar-wrapper">
                  <div className="tf-avatar-ring" />
                  <div className="tf-avatar-core">K</div>
                </div>
                <div className="mt-4 text-center space-y-1">
                  <p className="font-semibold text-slate-50 tracking-wide">
                    Kavyansh Kapoor
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Data Analyst &amp; AI / ML Developer
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 justify-center text-[10px] text-slate-300">
                  <span className="tf-chip-small">
                    Python • TensorFlow • PyTorch
                  </span>
                  <span className="tf-chip-small">
                    React • Node.js • LangChain
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.section>

          {/* ABOUT */}
          <AnimatedSection id="about" title="About Me">
            <motion.div
              className="tf-card text-sm md:text-base text-slate-200 leading-relaxed"
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p>
                I am a Computer Science engineering student at VIT Bhopal with a
                strong interest in building solutions powered by Artificial
                Intelligence, Machine Learning and Data Analytics. I enjoy
                developing systems that combine smart algorithms with scalable
                software — whether it’s a computer vision project, a RAG-based
                chatbot, or an optimization-based research problem.
              </p>
              <p className="mt-3">
                My hands-on experience includes Python, TensorFlow, PyTorch,
                OpenCV, NLP, LangChain, React and full-stack development. I like
                taking ownership of projects from idea to deployment — including
                data preprocessing, model design, backend integration and
                delivering complete end-to-end applications.
              </p>
            </motion.div>
          </AnimatedSection>

          {/* SKILLS */}
          <AnimatedSection id="skills" title="My Skills & Tools">
            <div className="grid gap-4 md:grid-cols-3">
              <SkillCategory
                title="Languages & Core"
                items={[
                  { icon: <SiPython />, label: "Python" },
                  { icon: <SiJavascript />, label: "JavaScript" },
                  { label: "Java" },
                  { label: "C / C++" },
                  { label: "SQL" },
                ]}
              />
              <SkillCategory
                title="Frameworks & Platforms"
                items={[
                  { icon: <SiReact />, label: "React" },
                  { label: "Node.js" },
                  { label: "Flask / FastAPI" },
                  { icon: <SiMongodb />, label: "MongoDB" },
                ]}
              />
              <SkillCategory
                title="AI / ML & Tools"
                items={[
                  { icon: <SiTensorflow />, label: "TensorFlow" },
                  { icon: <SiPytorch />, label: "PyTorch" },
                  { label: "OpenCV" },
                  { label: "Pandas · NumPy" },
                  { label: "LangChain · RAG" },
                ]}
              />
            </div>
          </AnimatedSection>

          {/* CERTIFICATES */}
          <AnimatedSection id="certificates" title="Professional Certificates">
            <div className="grid gap-4 md:grid-cols-3">
              <CertificateCard
                image={certNPTEL}
                title="Introduction to Machine Learning"
                issuer="NPTEL · IIT Madras"
                date="Jan–Apr 2025"
                description="12-week NPTEL course covering core ML algorithms, model evaluation, overfitting/underfitting and practical assignments. Secured an overall score of 82%."
              />
              <CertificateCard
                image={certBits}
                title="The Bits and Bytes of Computer Networking"
                issuer="Google · Coursera"
                date="Dec 2025"
                description="Completed coursework on computer networking fundamentals including TCP/IP, routing, DNS, HTTP and troubleshooting real-world network issues."
                link="https://coursera.org/verify/4MUCIKCEOS7F"
              />
              <CertificateCard
                image={certDeloitte}
                title="Technology Job Simulation"
                issuer="Deloitte · Forage"
                date="July 2025"
                description="Completed Deloitte Technology virtual job simulation focusing on coding and development tasks aligned with consulting-style engineering workflows."
              />
              <CertificateCard
                image={certTata}
                title="GenAI Powered Data Analytics Job Simulation"
                issuer="Tata · Forage"
                date="July 2025"
                description="Worked on exploratory data analysis, AI-based delinquency prediction, data storytelling and designing an AI-driven collections strategy as part of a GenAI analytics simulation."
              />
              <CertificateCard
                image={certBHU}
                title="RDNOPA 2025 & ICONA 2025 – Conference Participation"
                issuer="Banaras Hindu University & ENSTA Paris"
                date="Oct 29–31, 2025"
                description="Presented a paper titled 'Conjugate Gradient Descent Method for Optimization Problems Under Interval Uncertainty' at the Indo-French seminar and international conference on nonlinear optimization."
              />
            </div>
          </AnimatedSection>

          {/* PROJECTS */}
          <AnimatedSection id="projects" title="Featured Projects">
            <div className="grid gap-4 md:grid-cols-3">
              <ProjectCard
                badge="CV"
                title="Automatic Number Plate Recognition (ANPR)"
                tech={["Python", "OpenCV", "TensorFlow", "Flask", "Celery"]}
                description="Real-time ANPR system to detect and recognize license plates from video streams."
                bullets={[
                  "Improved recognition through optimized preprocessing.",
                  "Asynchronous backend using Celery + Redis.",
                ]}
                link="https://github.com/Kavix28"
              />
              <ProjectCard
                badge="NLP"
                title="Campus Connect Chatbot (RAG-based)"
                tech={["Python", "LangChain", "Rasa", "FAISS"]}
                description="RAG-powered chatbot that answers campus queries using semantic search."
                bullets={[
                  "Vector store with FAISS for document retrieval.",
                  "High precision in context retrieval and responses.",
                ]}
                link="https://github.com/Kavix28/CHATBOT"
              />
              <ProjectCard
                badge="Full-Stack"
                title="Dhawan & Associates Legal Website"
                tech={["React", "Node.js", "REST APIs"]}
                description="Responsive website for a legal firm with modern UI and secure backend."
                bullets={[
                  "Implemented authentication and clean REST APIs.",
                  "Improved client engagement and online presence.",
                ]}
                link="https://dhawanandassociates.in"
              />
            </div>
          </AnimatedSection>

          {/* ACHIEVEMENTS */}
          <AnimatedSection id="achievements" title="Achievements & Recognition">
            <div className="grid gap-4 md:grid-cols-3">
              <AchievementCard
                year="2025"
                title="Research in Optimization & Interval Methods"
                description="Working on interval quasi-Newton and conjugate gradient-based techniques for robust multi-objective optimization and improved convergence."
              />
              <AchievementCard
                year="2025"
                title="Conference Presentation at BHU"
                description="Presented the paper 'Conjugate Gradient Descent Method for Optimization Problems Under Interval Uncertainty' at RDNOPA 2025 & ICONA 2025 hosted by Banaras Hindu University."
              />
              <AchievementCard
                year="2024"
                title="Client-Facing Web Delivery"
                description="Delivered a production-ready full-stack portfolio website for Dhawan & Associates, handling requirements, UI, backend APIs and deployment."
              />
            </div>
          </AnimatedSection>

          {/* EDUCATION & EXPERIENCE */}
          <AnimatedSection id="edu-exp" title="Education & Experience">
            <div className="flex justify-center mb-4">
              <div className="inline-flex items-center rounded-full bg-slate-900/80 border border-slate-700 p-1 text-xs tf-chip">
                <button
                  onClick={() => setEduTab("education")}
                  className={`px-4 py-1 rounded-full transition-colors ${
                    eduTab === "education"
                      ? "bg-sky-500 text-slate-950"
                      : "text-slate-300 hover:text-sky-200"
                  }`}
                >
                  Education
                </button>
                <button
                  onClick={() => setEduTab("experience")}
                  className={`px-4 py-1 rounded-full transition-colors ${
                    eduTab === "experience"
                      ? "bg-sky-500 text-slate-950"
                      : "text-slate-300 hover:text-sky-200"
                  }`}
                >
                  Experience
                </button>
              </div>
            </div>

            {eduTab === "education" ? (
              <div className="grid gap-4 md:grid-cols-2">
                <TimelineItem
                  year="2023 – Present"
                  title="B.Tech in Computer Science & Engineering"
                  subtitle="VIT Bhopal University"
                  description="Specializing in AI, ML, optimization, algorithms and system design."
                />
                <TimelineItem
                  year="2021 – 2023"
                  title="Senior Secondary (Science)"
                  subtitle="Father Agnel School, Noida"
                  description="Physics, Chemistry, Mathematics with a strong foundation in problem-solving."
                />
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <TimelineItem
                  year="2025"
                  title="Researcher — Optimization of Newton–Raphson & Interval Methods"
                  subtitle="School of Computing Science & Engineering, VIT Bhopal"
                  description="Exploring enhanced Newton–Raphson and interval-based gradient methods and validating them on benchmark multi-objective optimization problems."
                />
                <TimelineItem
                  year="Oct 2025"
                  title="Conference Presenter — RDNOPA 2025 & ICONA 2025"
                  subtitle="Department of Mathematics, Banaras Hindu University, Varanasi"
                  description="Presented work on 'Conjugate Gradient Descent Method for Optimization Problems Under Interval Uncertainty' at an Indo-French seminar and international conference."
                />
                <TimelineItem
                  year="2024"
                  title="Full-Stack Developer — Dhawan & Associates"
                  subtitle="Freelance / Client Work"
                  description="Handled requirements, UI, backend APIs and deployment for a legal firm website improving its digital presence."
                />
              </div>
            )}
          </AnimatedSection>

          {/* CONTACT */}
          <AnimatedSection id="contact" title="Get In Touch">
            <motion.div
              className="tf-card grid gap-6 md:grid-cols-2 text-sm"
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="space-y-3">
                <p className="text-slate-200">
                  Open to internships, research collaborations and AI/ML
                  projects. Feel free to reach out if you&apos;d like to build
                  something impactful together.
                </p>
                <p className="flex items-center gap-2">
                  <HiOutlineMail className="text-sky-400" />
                  <span className="font-medium text-slate-100">Email:</span>
                  <a
                    href="mailto:kavyakapoor28i@gmail.com"
                    className="text-sky-300 hover:text-sky-200"
                  >
                    kavyakapoor28i@gmail.com
                  </a>
                </p>
                <p>
                  <span className="font-medium text-slate-100">Phone:</span>{" "}
                  <span className="text-sky-300">+91 9958277244</span>
                </p>
                <p>
                  <span className="font-medium text-slate-100">Location:</span>{" "}
                  VIT Bhopal University, Madhya Pradesh, India
                </p>
                <div className="flex gap-3 pt-2 text-xs">
                  <a
                    href="https://www.linkedin.com/in/kavyansh-kapoor-a8052028a/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-100"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/Kavix28"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-100"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>

              {/* Contact form using Web3Forms */}
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <input
                  type="hidden"
                  name="access_key"
                  value="370e461a-82c9-4663-8b13-b76905fe5ca7"
                />

                <InputField
                  label="Your Name"
                  type="text"
                  name="name"
                  required={true}
                />
                <InputField
                  label="Your Email"
                  type="email"
                  name="email"
                  required={true}
                />
                <InputField
                  label="Subject"
                  type="text"
                  name="subject"
                  required={true}
                />
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300">
                    Your Message
                  </label>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg bg-slate-950/80 border border-slate-700 px-3 py-2 text-xs focus:outline-none focus:border-sky-400"
                    placeholder="Write your message..."
                    name="message"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="tf-primary-btn px-5 py-2 rounded-full text-xs font-semibold text-slate-950"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </AnimatedSection>
        </main>

        {/* SCROLL TO TOP BUTTON */}
        {showTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-5 right-5 z-40 rounded-full bg-sky-500 text-slate-950 p-3 shadow-xl hover:bg-sky-400 transition-colors"
          >
            <BsArrowUp size={18} />
          </button>
        )}

        {/* SUCCESS POPUP */}
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex items_center justify-center bg-black/60 backdrop-blur-sm"
            onClick={() => setSuccess(false)}
          >
            <div
              className="tf-card text-center max-w-xs mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-lg font-semibold text-sky-300">
                🎉 Message Sent!
              </h2>
              <p className="text-sm text-slate-200 mt-2">
                Thank you for reaching out. I&apos;ll get back to you as soon as
                possible.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-4 tf-primary-btn px-5 py-2 rounded-full text-xs font-semibold text-slate-950"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}

        {/* FOOTER */}
        <footer className="border-t border-slate-800/70 py-4 text-center text-[11px] text-slate-400 bg-nav/60">
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-slate-100">Kavyansh Kapoor</span> ·
          Portfolio
        </footer>
      </div>
    </LayoutGroup>
  );
}

/* ----------------- REUSABLE COMPONENTS ----------------- */

function AnimatedSection({ id, title, children }) {
  return (
    <motion.section
      id={id}
      className="space-y-5"
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="text-center">
        <motion.h2
          className="section-heading"
          variants={fadeIn}
          transition={{ duration: 0.4 }}
        >
          {title}
        </motion.h2>
        <div className="section-heading-underline" />
      </div>
      {children}
    </motion.section>
  );
}

function HeroStat({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-950/80 border border-slate-700/80 px-3 py-2 tf-stat">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-base md:text-lg font-semibold text-sky-300">
        {value}
      </p>
    </div>
  );
}

function SkillCategory({ title, items }) {
  return (
    <motion.div
      className="tf-card text-sm hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(56,189,248,0.35)] transition-transform"
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <h3 className="font-semibold text-slate-50 mb-3 flex items-center gap-2">
        <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-sky-400 to-emerald-400" />
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center rounded-full border border-slate-700 bg-slate-950/80 px-3 py-1 text-[11px] text-slate-200 tf-chip"
          >
            {item.icon && (
              <span className="text-[14px] mr-1 flex items-center">
                {item.icon}
              </span>
            )}
            {item.label}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function CertificateCard({ image, title, issuer, date, description, link }) {
  const isPlaceholder = !link;

  return (
    <motion.div
      className="tf-card text-sm flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(129,140,248,0.45)] transition-transform"
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div>
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-44 object-cover rounded-xl mb-3 border border-slate-700"
          />
        )}
        <h3 className="font-semibold text-slate-50">{title}</h3>
        <p className="text-xs text-slate-400 mt-1">
          {issuer}
          {date ? ` • ${date}` : ""}
        </p>
        <p className="text-xs md:text-sm text-slate-200 mt-3">{description}</p>
      </div>
      {!isPlaceholder && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block text-[11px] text-sky-300 hover:text-sky-100"
        >
          View Certificate →
        </a>
      )}
    </motion.div>
  );
}

/* PROJECT CARD – whole card is clickable */
function ProjectCard({ badge, title, tech, description, bullets, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="tf-card text-sm flex flex-col justify-between cursor-pointer hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(56,189,248,0.35)] transition-transform"
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div>
        <span className="inline-flex items-center px-3 py-1 mb-2 rounded-full bg-sky-500/15 text-[11px] text-sky-300 border border-sky-500/50">
          {badge}
        </span>
        <h3 className="font-semibold text-slate-50">{title}</h3>
        <div className="flex flex-wrap gap-1 mt-1 text-[10px] text-slate-300">
          {tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-700"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="text-xs md:text-sm text-slate-200 mt-2">{description}</p>
        <ul className="mt-2 space-y-1 text-xs text-slate-300">
          {bullets.map((b) => (
            <li key={b}>• {b}</li>
          ))}
        </ul>
      </div>
      <span className="mt-3 inline-block text-[11px] text-sky-300 hover:text-sky-100">
        🔗 View →
      </span>
    </motion.a>
  );
}

function AchievementCard({ year, title, description }) {
  return (
    <motion.div
      className="tf-card text-sm flex flex-col gap-2 hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(56,189,248,0.25)] transition-transform"
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="inline-flex items-center gap-2 text-[11px] text-sky-300">
        <span className="px-2 py-0.5 rounded-full border border-sky-400/60 bg-sky-500/10">
          {year}
        </span>
        <span>🏅 Achievement</span>
      </div>
      <h3 className="font-semibold text-slate-50">{title}</h3>
      <p className="text-xs md:text-sm text-slate-200">{description}</p>
    </motion.div>
  );
}

function TimelineItem({ year, title, subtitle, description }) {
  return (
    <motion.div
      className="tf-card text-sm hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(129,140,248,0.35)] transition-transform"
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <p className="text-[11px] text-sky-300 mb-1">{year}</p>
      <h4 className="font-semibold text-slate-50 text-sm">{title}</h4>
      <p className="text-[11px] text-slate-400 mb-2">{subtitle}</p>
      <p className="text-xs md:text-sm text-slate-200">{description}</p>
    </motion.div>
  );
}

function InputField({ label, type, name, required }) {
  return (
    <div className="space-y-1">
      <label className="text-[11px] text-slate-300">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-lg bg-slate-950/80 border border-slate-700 px-3 py-2 text-xs focus:outline-none focus:border-sky-400"
        placeholder={label}
      />
    </div>
  );
}
