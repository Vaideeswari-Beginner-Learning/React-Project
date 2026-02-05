import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DATA = {
  name: "Vaideeswari",
  role: "Full Stack Developer",
  skills: ["MongoDB", "Express.js", "React.js", "Node.js", "MERN Stack"],
  phone: "+91 8428491232",
  email: "vaideeswari8@email.com",
  linkedin: "https://www.linkedin.com/in/vaideeswari-v-b7a89b38a",
  github: "https://github.com/Vaideeswari-Beginner-Learning/Just-Learnings",
  resume:"my-learnings\public\RESUME.pdf",

  projects: [
    {
      title: "Leave Request Management System",
      desc: "Employee leave apply, admin approval/reject, leave status tracking dashboard.",
      tags: ["MERN", "Admin Panel", "CRUD"],
    },
    {
      title: "Weather App",
      desc: "Shows live weather details using API (temperature, humidity, condition).",
      tags: ["React", "API", "UI"],
    },
    {
      title: "To-Do List App",
      desc: "Add, update, delete tasks with a clean responsive UI.",
      tags: ["React", "CRUD", "Local Storage"],
    },
    {
      title: " Expense Tracker",
      desc: "A responsive expense tracker built using HTML, CSS, and JavaScript to manage income and expenses with real-time balance updates.",
      tags: ["css", "html", "javascript"]
          }
  ],
education: [
  {
    college: "Marutam Nelli Polytechnic College",
    degree: "Diploma in Computer Science",
    period: "2022 – 2025",
    desc: "Focused on programming fundamentals, database concepts, and web development with practical project exposure."
  }
],

  certificates: [
    {
      title: "MERN Stack Development",
      org: "Online Course",
      year: "2025",
      id: "CERT-001",
    },
    {
      title: "JavaScript Fundamentals",
      org: "Online Course",
      year: "2024",
      id: "CERT-002",
    },
    {
      title: "React JS",
      org: "Online Course",
      year: "2024",
      id: "CERT-003",
    },
  ],
  experience: [
  {
    role: "Full Stack Developer",
    company: <h2>Forge India Connect</h2>,
    location: "Krishnagiri",
    startYear: "2025",
    endYear: "Present",
    desc: "Currently working on full-stack MERN applications, building responsive UI and backend APIs."
  }
],
};




export default function App() {
  const [tab, setTab] = useState("Home");
  const [q, setQ] = useState("");

  useEffect(() => {
    document.body.className = "bg";
  }, []);

  const filteredCertificates = useMemo(() => {
    if (!q.trim()) return DATA.certificates;
    return DATA.certificates.filter((c) =>
      (c.title + " " + c.org + " " + c.id + " " + c.year)
        .toLowerCase()
        .includes(q.toLowerCase())
    );
  }, [q]);

  return (
    <div className="page">
      {/* TOP BAR */}
      <header className="header animate">
        <div className="hero">
          <img src="\profile.jpg" alt="Vaideeswari" className="profile" />

          <div className="heroText">
            <h1>{DATA.name}</h1>
            <h3>{DATA.role}</h3>
            <p className="subtitle">{DATA.degree}</p>

            {/* Contact Row */}
            <div className="contactRow">
              <a className="contactPill" href={`tel:${DATA.phone}`}>📞 {DATA.phone}</a>
              <a className="contactPill" href={`mailto:${DATA.email}`}>✉️ {DATA.email}</a>
              <a className="contactPill" href={DATA.linkedin} target="_blank" rel="noreferrer">🔗 LinkedIn</a>
              <a className="contactPill" href={DATA.github} target="_blank" rel="noreferrer">💻 GitHub</a>
            </div>
       <div className="resumeWrap">
    <a href="/RESUME.pdf" download className="resumeBtn">
      ⬇️ Download Resume
    </a>
  </div>

          </div>
        </div>
      </header>

      {/* NAV TABS */}
      <div className="tabs animate delay">
        {["Home", "Education","Projects", "Certifications", "Experience"].map((t) => (
          <button
            key={t}
            className={`tabBtn ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}

        {/* Search only for Certifications */}
        {tab === "Certifications" && (
          <input
            className="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search certificates..."
          />
        )}
      </div>

      {/* CONTENT */}
      <main className="content">
        {tab === "Home" && (
          <>
            <section className="card animate">
              <h2>Skills</h2>
              <div className="chips">
                {DATA.skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </section>

            <section className="card animate delay">
              <h2>Quick Summary</h2>
              <p className="text">
               As a MERN Stack Intern, I am gaining hands-on experience by developing real-world projects and exploring modern web technologies. 
               I work with React.js for building interactive user interfaces and Node.js with Express.js for backend development, along with MongoDB for database operations.
               I am continuously improving my skills through practical learning, problem-solving, and project implementation, with the goal of becoming a proficient full-stack developer.
              </p>
            </section>
          </>
        )}
        {tab === "Education" && (
  <section className="card animate">
    <h2>Education</h2>

    <div className="cardsGrid">
      {DATA.education.map((edu, index) => (
        <div className="miniCard" key={index}>
          <h4>{edu.degree}</h4>
          <p className="muted">{edu.college}</p>
          <span className="certYear">{edu.period}</span>
          <p className="text">{edu.desc}</p>
        </div>
      ))}
    </div>
  </section>
)}

 {tab === "Experience" && (
  <section className="card animate">
    <h2>Experience</h2>

    <div className="cardsGrid">
      {DATA.experience.map((e, index) => (
        <div className="miniCard" key={index}>
          <h4>{e.role}</h4>

          <p className="muted">
            {e.company} • {e.location}
          </p>

          <span className="certYear">
            {e.startYear} – {e.endYear}
          </span>

          <p className="text">{e.desc}</p>
        </div>
      ))}
    </div>
  </section>
)}




        {tab === "Projects" && (
          <section className="card animate">
            <h2>Projects</h2>
            <div className="cardsGrid">
              {DATA.projects.map((p) => (
                <div className="miniCard" key={p.title}>
                  <h4>{p.title}</h4>
                  <p className="muted">{p.desc}</p>
                  <div className="miniTags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === "Certifications" && (
          <section className="card animate">
            <h2>Certifications</h2>

            <div className="cardsGrid">
              {filteredCertificates.map((c) => (
                <div className="certCard" key={c.id}>
                  <div className="certTop">
                    <h4>{c.title}</h4>
                    <span className="certYear">{c.year}</span>
                  </div>
                  <p className="muted">{c.org}</p>
                  <p className="certId">ID: {c.id}</p>
                </div>
              ))}

              {filteredCertificates.length === 0 && (
                <p className="muted">No certificates found for “{q}”.</p>
              )}
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        © 2025 {DATA.name} | {DATA.role}
      </footer>
    </div>
  );
}