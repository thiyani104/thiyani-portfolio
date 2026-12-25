import { motion } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import { experience, education } from "../data/portfolioData";

export default function ExperienceEdu() {
  return (
    <section id="experience" className="section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Background</span>
          <h2 className="section-title">Experience &amp; Education</h2>
        </div>

        <div className="timeline-grid">
          {/* Experience Column */}
          <div>
            <h3 className="timeline-column-title">
              <Briefcase size={22} color="#3B82F6" />
              Work Experience
            </h3>
            <div className="timeline-list">
              {experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  className="timeline-card"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="timeline-dot" />
                  <p className="timeline-period">{exp.period}</p>
                  <h4>{exp.role}</h4>
                  <p className="timeline-org">{exp.organization}</p>
                  <ul className="project-highlights">
                    {exp.details.map((detail, i) => (
                      <li key={i}>• {detail}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <h3 className="timeline-column-title">
              <GraduationCap size={22} color="#3B82F6" />
              Education &amp; Qualifications
            </h3>
            <div className="timeline-list">
              {education.map((edu, idx) => (
                <motion.div
                  key={idx}
                  className="timeline-card"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <span className="timeline-dot" />
                  <p className="timeline-period">{edu.period}</p>
                  <h4>{edu.degree}</h4>
                  <p className="timeline-org">{edu.institution}</p>
                  <p style={{ fontSize: "0.86rem", color: "#334155" }}>{edu.status}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}