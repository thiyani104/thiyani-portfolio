import React, { useState, useEffect, useCallback } from "react";
import {
  FolderGit2,
  ExternalLink,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Code2,
  CheckCircle2,
  Maximize2,
} from "lucide-react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cardSlides, setCardSlides] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalSlide, setModalSlide] = useState(0);
  const [brokenImages, setBrokenImages] = useState({});

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getCategoryCount = (cat) =>
    cat === "All"
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  const changeCardSlide = (e, projectTitle, total, direction) => {
    e.stopPropagation();
    setCardSlides((prev) => {
      const current = prev[projectTitle] || 0;
      const next = (current + direction + total) % total;
      return { ...prev, [projectTitle]: next };
    });
  };

  const setCardSlideDirect = (e, projectTitle, index) => {
    e.stopPropagation();
    setCardSlides((prev) => ({ ...prev, [projectTitle]: index }));
  };

  const openGallery = (project, startIndex = 0) => {
    if (!project.screenshots || project.screenshots.length === 0) return;
    setSelectedProject(project);
    setModalSlide(startIndex);
  };

  const closeGallery = useCallback(() => {
    setSelectedProject(null);
    setModalSlide(0);
  }, []);

  const nextModalSlide = useCallback(() => {
    if (!selectedProject) return;
    setModalSlide((prev) => (prev + 1) % selectedProject.screenshots.length);
  }, [selectedProject]);

  const prevModalSlide = useCallback(() => {
    if (!selectedProject) return;
    setModalSlide((prev) =>
      prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1
    );
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowRight") nextModalSlide();
      if (e.key === "ArrowLeft") prevModalSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, closeGallery, nextModalSlide, prevModalSlide]);

  const handleImageError = (src) => {
    setBrokenImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section id="projects" className="section-light">
      <div className="container">
        <div className="section-header projects-header-modern">
          <div>
            <span className="section-eyebrow">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          
        </div>

        {/* Modern Category Filter Bar with Counts */}
        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={activeCategory === cat ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              <span className="filter-count">{getCategoryCount(cat)}</span>
            </button>
          ))}
        </div>

        {/* Creative Responsive Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const validScreenshots = (project.screenshots || []).filter(
              (src) => !brokenImages[src]
            );
            const hasScreenshots = validScreenshots.length > 0;
            const currentSlide =
              (cardSlides[project.title] || 0) %
              Math.max(validScreenshots.length, 1);
            const badgeClass = project.type.toLowerCase();

            return (
              <article
                key={project.title}
                className="project-card-modern"
                style={{ "--delay": `${index * 60}ms` }}
              >
                {/* In-Card Interactive Screenshot Carousel */}
                <div
                  className={`project-carousel ${
                    !hasScreenshots ? "is-fallback" : ""
                  }`}
                  onClick={() =>
                    hasScreenshots && openGallery(project, currentSlide)
                  }
                >
                  {hasScreenshots ? (
                    <>
                      <img
                        src={validScreenshots[currentSlide]}
                        alt={`${project.title} screenshot ${currentSlide + 1}`}
                        onError={() =>
                          handleImageError(validScreenshots[currentSlide])
                        }
                        className="project-carousel-img"
                      />

                      {/* Counter Pill */}
                      <span className="carousel-counter">
                        <Images size={13} />
                        {currentSlide + 1} / {validScreenshots.length}
                      </span>

                      {/* Expand Button */}
                      <button
                        type="button"
                        className="carousel-expand"
                        onClick={(e) => {
                          e.stopPropagation();
                          openGallery(project, currentSlide);
                        }}
                        aria-label="Open full gallery"
                        title="Expand Gallery"
                      >
                        <Maximize2 size={15} />
                      </button>

                      {/* Left / Right Arrows (shown when 2+ screenshots) */}
                      {validScreenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            className="carousel-arrow prev"
                            onClick={(e) =>
                              changeCardSlide(
                                e,
                                project.title,
                                validScreenshots.length,
                                -1
                              )
                            }
                            aria-label="Previous screenshot"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            className="carousel-arrow next"
                            onClick={(e) =>
                              changeCardSlide(
                                e,
                                project.title,
                                validScreenshots.length,
                                1
                              )
                            }
                            aria-label="Next screenshot"
                          >
                            <ChevronRight size={16} />
                          </button>

                          {/* Dot Indicators */}
                          <div className="carousel-dots">
                            {validScreenshots.map((_, idx) => (
                              <button
                                key={idx}
                                type="button"
                                className={`carousel-dot ${
                                  idx === currentSlide ? "active" : ""
                                }`}
                                onClick={(e) =>
                                  setCardSlideDirect(e, project.title, idx)
                                }
                                aria-label={`Go to screenshot ${idx + 1}`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="project-media-fallback">
                      <Code2 size={36} />
                      <span>{project.category}</span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="project-body-modern">
                  <div>
                    <div className="card-header">
                      <div className="card-header-left">
                        <span className={`project-badge ${badgeClass}`}>
                          {project.type}
                        </span>
                        <span className="project-cat-label">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="project-title">{project.title}</h3>

                    <ul className="project-highlights">
                      {project.highlights.map((point, idx) => (
                        <li key={idx}>
                          <CheckCircle2
                            size={15}
                            className="bullet-icon"
                            color="var(--color-accent)"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-footer-modern">
                    <div className="tech-tags">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions-row">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-action-btn primary"
                        >
                          <FolderGit2 size={15} /> Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-action-btn secondary"
                        >
                          <ExternalLink size={15} /> Live
                        </a>
                      )}
                      {hasScreenshots && (
                        <button
                          type="button"
                          className="proj-action-btn ghost"
                          onClick={() => openGallery(project, currentSlide)}
                        >
                          <Images size={15} /> Gallery ({validScreenshots.length})
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Gallery Modal */}
      {selectedProject && (
        <div className="lightbox-backdrop" onClick={closeGallery}>
          <div
            className="lightbox-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-header">
              <div>
                <h3>{selectedProject.title}</h3>
                <p>
                  Screenshot {modalSlide + 1} of{" "}
                  {selectedProject.screenshots.length} · Use ← → keys to navigate
                </p>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={closeGallery}
                aria-label="Close gallery"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-stage">
              <img
                src={selectedProject.screenshots[modalSlide]}
                alt={`${selectedProject.title} screenshot ${modalSlide + 1}`}
              />
              {selectedProject.screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-nav prev"
                    onClick={prevModalSlide}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="lightbox-nav next"
                    onClick={nextModalSlide}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {selectedProject.screenshots.length > 1 && (
              <div className="lightbox-thumbs">
                {selectedProject.screenshots.map((imgSrc, idx) => (
                  <button
                    type="button"
                    key={imgSrc}
                    onClick={() => setModalSlide(idx)}
                    className={`lightbox-thumb ${
                      idx === modalSlide ? "active" : ""
                    }`}
                  >
                    <img src={imgSrc} alt={`Thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}