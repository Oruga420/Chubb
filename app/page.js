"use client";

import { useCallback, useState } from "react";
import WebGLLayer from "../components/WebGLLayer";

const skills = [
  "Generative AI",
  "LLMs (OpenAI, Anthropic, Gemini)",
  "Agentic Workflows",
  "RAG",
  "Custom MCP Servers",
  "GCP",
  "AWS",
  "Vercel",
  "CI/CD Pipelines",
  "Python",
  "Next.js",
  "API Design",
  "Full Stack Development",
  "Salesforce (Agentforce, AI Associate)",
  "Zapier",
  "Docker / Containerization",
];

const experience = [
  {
    role: "AI Solutions Architect",
    company: "Assent",
    location: "Toronto, Ontario",
    dates: "February 2025 - Present",
    bullets: [
      "Architected and deployed a secure GenAI stack using OpenAI, Anthropic, and Gemini models, utilizing live RAG and custom MCP servers to expose compliance data safely to agentic workflows.",
      "Achieved over $1 Million in savings and replaced 20,000+ man-hours of manual work by implementing high-throughput AI automations and internal tools.",
      "Drove internal AI adoption from 47% to 97%, establishing governance frameworks and documentation that allowed admins and developers to adopt AI tools confidently.",
      "Built scalable internal tools to replace repetitive operational tasks, ensuring systems were auditable and production-ready.",
    ],
  },
  {
    role: "AI Solutions Architect",
    company: "Sesh | Ai Solutions",
    location: "Toronto, Ontario",
    dates: "November 2021 - Present",
    bullets: [
      "Designed the architecture for over 120 GenAI applications and 90+ chatbots, all currently in productive stages across 30+ different clients.",
      "Developed full-stack AI solutions blending Next.js frontends with automation backends for immediate data capture and lead conversion.",
      "Led a community of 100+ members, delivering technical tutorials on GenAI news and workflow implementation.",
      "Supported 40+ small businesses with pro-bono GenAI implementations, saving them thousands of dollars in operational costs.",
    ],
  },
  {
    role: "Salesforce Consultant (AI Focus)",
    company: "Online Business Systems",
    location: "Toronto, Ontario",
    dates: "June 2024 - November 2024",
    bullets: [
      "Led the implementation of Salesforce Agentforce, configuring AI assistants and copilots to define use cases and wire data access safely.",
      "Established reusable patterns for prompt engineering and action configuration to speed up client onboarding.",
      "Aligned sales and marketing teams through MCAE automation and AI-driven scoring models.",
    ],
  },
  {
    role: "Salesforce Manager / AI Lead",
    company: "Globalization Partners",
    location: "Ontario, Canada",
    dates: "November 2018 - November 2023",
    bullets: [
      "Transformed from Platform Manager to AI Lead, building 'GIA' (internal chatbot) and early GenAI-powered workflows for ticketing and development support.",
      "Managed a complex Salesforce org with 1,000+ licenses, ensuring high availability and scalability for global operations.",
      "Implemented 'vibe coding' patterns using LLMs to accelerate development while adhering to strict compliance standards.",
    ],
  },
];

const education = [
  {
    program: "Ingenieria en Sistemas (Systems Engineering)",
    school: "Universidad Marista de MAcrida",
    years: "2004 - 2007",
  },
  {
    program: "Certifications",
    school: "Salesforce Certified AI Associate, Salesforce Certified Administrator (SCA)",
    years: "",
  },
  {
    program: "Projects & Community",
    school:
      "Tech Speaker: Frequent speaker for Latinas in Tech and Somos Latinos in Tech Ottawa regarding AI workflows.",
    years: "",
    details: [
      "AI Educator: Creator of extensive tutorials and demos helping communities extrapolate AI tech into day-to-day tasks (eloruga.com).",
    ],
  },
];

export default function Home() {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const handleDownloadPdf = useCallback(async () => {
    const target = document.getElementById("resume-card");
    if (!target) return;

    try {
      setError("");
      setDownloading(true);
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const canvas = await html2canvas(target, {
        scale: 2,
        backgroundColor: "#f7faff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.88);
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight, undefined, "FAST");
      pdf.save("alejandro-de-la-mora-resume.pdf");
    } catch (e) {
      console.error(e);
      setError("Download failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  }, []);

  return (
    <main>
      <div className="page-shell">
        <div className="download-bar">
          <button className="download-btn" onClick={handleDownloadPdf} disabled={downloading}>
            {downloading ? "Preparing PDF..." : "Download PDF"}
          </button>
        </div>

        <div id="resume-card" className="hero">
          <WebGLLayer />
          <div className="hero-content">
            <div className="name-block">
              <p className="role">AI Solutions Architect & Engineer</p>
              <h1>Alejandro De La Mora</h1>
              <div className="summary">
                Senior AI Solutions Architect and Engineer with a proven track record of designing
                and deploying scalable Generative AI systems and Agentic workflows in enterprise
                environments. Expert in architecting LLM solutions that drive massive productivity,
                evidenced by saving over 20,000 man-hours ($1M+ value) through automation. Deep
                experience in full-stack AI development (Next.js, Python, GCP, AWS) and RAG
                architectures, driving AI adoption from 47% to 97% by bridging technical complexity
                with tangible business outcomes.
              </div>
            </div>

            <div className="contact-card">
              <h3>Contact</h3>
              <div className="contact-grid">
                <div className="contact-item">
                  <span>Phone</span>
                  +1 437 243 3693
                </div>
                <div className="contact-item">
                  <span>Email</span>
                  alex@seshwithfriends.org
                </div>
                <div className="contact-item">
                  <span>LinkedIn</span>
                  <a href="https://www.linkedin.com/in/amorac/">linkedin.com/in/amorac</a>
                </div>
                <div className="contact-item">
                  <span>Website</span>
                  <a href="http://www.eloruga.com">eloruga.com</a>
                </div>
                <div className="contact-item">
                  <span>GitHub</span>
                  <a href="https://github.com/Oruga420">github.com/Oruga420</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="resume-body">
          <section className="section">
            <h2>Areas of Expertise</h2>
            <div className="tag-grid">
              {skills.map((skill) => (
                <span key={skill} className="pill">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Work Experience</h2>
            <div className="experience">
              {experience.map((item) => (
                <article key={`${item.company}-${item.role}`} className="role-card">
                  <div className="role-header">
                    <div className="role-title">
                      <strong>
                        {item.role} | {item.company}
                      </strong>
                      <span>{item.location}</span>
                    </div>
                    <div className="role-dates">{item.dates}</div>
                  </div>
                  <ul>
                    {item.bullets.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>Education & Certifications</h2>
            <div className="education">
              {education.map((item) => (
                <div key={item.program} className="edu-card">
                  <strong>{item.program}</strong>
                  <div>{item.school}</div>
                  {item.years ? <div>{item.years}</div> : null}
                  {item.details
                    ? item.details.map((detail) => <div key={detail}>{detail}</div>)
                    : null}
                </div>
              ))}
            </div>
          </section>
        </div>

        {error ? <p role="alert">{error}</p> : null}
      </div>
    </main>
  );
}
