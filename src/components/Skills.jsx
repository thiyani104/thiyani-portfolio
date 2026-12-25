import React, { useState } from "react";
import {
  LayoutGrid,
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  ArrowRight,
  ShieldCheck,
  Cog,
  Layers,
  Smartphone,
  Sparkles,
  CheckCircle2,
  CloudUpload,
} from "lucide-react";
import { skills } from "../data/portfolioData";

const categoryMeta = {
  "Programming Languages": {
    icon: Code2,
    subtitle: "Build, code and innovate",
  },
  "Frontend & UI/UX": {
    icon: Monitor,
    subtitle: "Create beautiful experiences",
  },
  "Backend & APIs": {
    icon: Server,
    subtitle: "Build powerful solutions",
  },
  "Databases & Cloud": {
    icon: Database,
    subtitle: "Store, manage and scale data",
  },
  "Tools, DevOps & QA": {
    icon: Wrench,
    subtitle: "Develop, deploy and maintain",
  },
};

// Devicon CDN SVG URLs for crisp official tech logos
const techLogos = {
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "JavaScript (ES6+)": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "C++": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  HTML5: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  CSS3: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
  "Framer Motion": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg",
  Vite: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
  Figma: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  Photoshop: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-original.svg",
  Illustrator: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/illustrator/illustrator-plain.svg",
  Canva: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg",
  "Spring Boot": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
  "ASP.NET Core 9": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  "SQL Server": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
  SQLite: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg",
  Supabase: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  Vercel: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
  "Android Studio": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/androidstudio/androidstudio-original.svg",
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
};

const fallbackIcons = {
  "Responsive Design": Smartphone,
  "REST APIs": Cog,
  "Entity Framework Core": Layers,
  "JWT & RBAC": ShieldCheck,
  Flyway: CloudUpload,
  "Software Testing": CheckCircle2,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", ...skills.map((s) => s.category)];

  const topRow = skills.slice(0, 2);
  const bottomRow = skills.slice(2);
  const filteredSingle = skills.filter((s) => s.category === activeTab);

  const renderCard = (group) => {
    const meta = categoryMeta[group.category] || {
      icon: Code2,
      subtitle: "Core technical stack",
    };
    const Icon = meta.icon;

    return (
      <article key={group.category} className="sk-card">
        <div className="sk-card-head">
          <div className="sk-card-title-group">
            <div className="sk-card-icon">
              <Icon size={20} />
            </div>
            <div>
              <h3>{group.category}</h3>
              <p>{meta.subtitle}</p>
            </div>
          </div>

          {activeTab === "All" ? (
            <button
              type="button"
              className="sk-view-all"
              onClick={() => setActiveTab(group.category)}
            >
              View All <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              className="sk-view-all"
              onClick={() => setActiveTab("All")}
            >
              Show All <ArrowRight size={14} />
            </button>
          )}
        </div>

        <div className="sk-icons-grid">
          {group.items.map((item) => {
            const logoUrl = techLogos[item];
            const FallbackIcon = fallbackIcons[item] || Sparkles;
            const invertDarkLogo = false;

            return (
              <div key={item} className="sk-tech-item" title={item}>
                <div className="sk-tech-badge">
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt={item}
                      className={invertDarkLogo ? "sk-logo-invert" : ""}
                      loading="lazy"
                    />
                  ) : (
                    <FallbackIcon size={26} className="sk-fallback-icon" />
                  )}
                </div>
                <span className="sk-tech-name">{item}</span>
              </div>
            );
          })}
        </div>
      </article>
    );
  };

  return (
    <section id="skills" className="sk-showcase">
      {/* Subtle decorative glow accents */}
      <div className="sk-glow sk-glow-left" />
      <div className="sk-glow sk-glow-right" />

      <div className="container sk-container">
        {/* Centered Header */}
        <div className="sk-header">
          <span className="sk-pill">My Skills</span>
          <h2 className="sk-title">
            Skills &amp; <span>Technologies</span>
          </h2>
          <p className="sk-subtitle">
            Here are the tools and technologies I work with to bring ideas to life.
          </p>
          <div className="sk-divider" />
        </div>

        {/* Category Filter Tabs */}
        <div className="sk-tabs">
          {tabs.map((tab) => {
            const TabIcon =
              tab === "All" ? LayoutGrid : categoryMeta[tab]?.icon || Code2;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`sk-tab ${activeTab === tab ? "active" : ""}`}
              >
                <TabIcon size={16} />
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Bento Layout: 2-col top + 3-col bottom when viewing All */}
        {activeTab === "All" ? (
          <>
            <div className="sk-row-top">{topRow.map(renderCard)}</div>
            <div className="sk-row-bottom">{bottomRow.map(renderCard)}</div>
          </>
        ) : (
          <div className="sk-row-single">
            {filteredSingle.map(renderCard)}
          </div>
        )}

        {/* Bottom Accent */}
        <div className="sk-footer-line">
          <span className="sk-footer-rule" />
          <span className="sk-footer-label">Always Learning</span>
          <span className="sk-footer-rule" />
        </div>
      </div>
    </section>
  );
}