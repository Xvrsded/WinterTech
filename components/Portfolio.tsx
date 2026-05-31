"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Globe, Layout } from "lucide-react";

const projects = [
  {
    id: "project-lms",
    name: "LMS",
    fullName: "Learning Management System",
    url: "https://lms-app-peach.vercel.app/",
    category: "Web Application",
    description:
      "Platform pembelajaran online dengan fitur manajemen materi, tugas, dan penilaian.",
    color: "#7C3AED",
    bg: "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)",
    accent: "rgba(124,58,237,0.1)",
    tags: ["Next.js", "Supabase", "TypeScript"],
  },
  {
    id: "project-rtrw-v1",
    name: "Kepengurusan RT/RW v1",
    fullName: "Kepengurusan RT/RW v1",
    url: "https://kepengurusan.vercel.app/",
    category: "Web Application",
    description:
      "Sistem administrasi RT/RW untuk pengelolaan data warga dan layanan administrasi.",
    color: "#2563EB",
    bg: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
    accent: "rgba(37,99,235,0.1)",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "project-rtrw-v2",
    name: "Kepengurusan RT/RW v2",
    fullName: "Kepengurusan RT/RW v2",
    url: "https://management-iota-seven.vercel.app/",
    category: "Web Application",
    description:
      "Versi modern dari sistem kepengurusan RT/RW dengan fitur yang lebih lengkap dan pengalaman pengguna yang lebih baik.",
    color: "#0891B2",
    bg: "linear-gradient(135deg, #ECFEFF 0%, #CFFAFE 100%)",
    accent: "rgba(8,145,178,0.1)",
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "project-riez",
    name: "Riez & Shine",
    fullName: "Riez & Shine",
    url: "https://riez.vercel.app/",
    category: "Website",
    description:
      "Website company profile modern dengan tampilan elegan dan profesional.",
    color: "#D97706",
    bg: "linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)",
    accent: "rgba(217,119,6,0.1)",
    tags: ["Next.js", "Framer Motion", "Tailwind"],
  },
  {
    id: "project-guerlain",
    name: "Guerlain",
    fullName: "Guerlain",
    url: "https://guerlain.vercel.app/",
    category: "Website",
    description:
      "Landing page premium dengan desain mewah dan pengalaman visual yang modern.",
    color: "#BE185D",
    bg: "linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)",
    accent: "rgba(190,24,93,0.1)",
    tags: ["React", "CSS Animation", "Responsive"],
  },
];

const categories = ["All", "Web Application", "Website"];

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      style={{
        padding: "100px 0",
        background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 100%)",
        position: "relative",
      }}
    >
      {/* Dot Pattern Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(#E5E7EB 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />
      <div className="container-site" ref={ref} style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "48px" }}
        >
          <span className="badge" style={{ marginBottom: "20px" }}>
            Portfolio
          </span>
          <h2 className="section-title" style={{ marginBottom: "16px" }}>
            Beberapa Project yang{" "}
            <span className="gradient-text">Telah Kami Kerjakan</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Setiap proyek dikerjakan dengan dedikasi penuh, menggunakan teknologi
            terkini untuk hasil terbaik.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "48px",
            flexWrap: "wrap",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "10px 22px",
                borderRadius: "100px",
                border: "1px solid",
                borderColor:
                  activeCategory === cat
                    ? "rgba(37,99,235,0.4)"
                    : "rgba(74,144,255,0.15)",
                background:
                  activeCategory === cat
                    ? "linear-gradient(135deg, #2563EB, #3B82F6)"
                    : "rgba(255,255,255,0.8)",
                color: activeCategory === cat ? "white" : "#475569",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.25s ease",
                boxShadow:
                  activeCategory === cat
                    ? "0 4px 14px rgba(37,99,235,0.3)"
                    : "none",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}
          className="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                id={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.07,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                whileHover={{ y: -6 }}
                style={{
                  background: "rgba(255,255,255,0.95)",
                  border: "1px solid rgba(74,144,255,0.1)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  cursor: "default",
                  boxShadow: "0 4px 20px rgba(74,144,255,0.07)",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    `${project.color}35`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 12px 40px ${project.color}18`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "rgba(74,144,255,0.1)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 4px 20px rgba(74,144,255,0.07)";
                }}
              >
                {/* Preview area */}
                <div
                  style={{
                    background: project.bg,
                    height: "180px",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {/* Browser mockup */}
                  <div
                    style={{
                      width: "85%",
                      background: "white",
                      borderRadius: "10px",
                      boxShadow: `0 8px 32px ${project.color}25`,
                      overflow: "hidden",
                      border: `1px solid ${project.color}20`,
                    }}
                  >
                    {/* Browser top bar */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "7px 10px",
                        background: "rgba(248,251,255,0.9)",
                        borderBottom: `1px solid ${project.color}15`,
                      }}
                    >
                      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                        <div
                          key={c}
                          style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            backgroundColor: c,
                          }}
                        />
                      ))}
                      <div
                        style={{
                          flex: 1,
                          marginLeft: "6px",
                          height: "16px",
                          background: "rgba(239,246,255,0.8)",
                          borderRadius: "4px",
                          display: "flex",
                          alignItems: "center",
                          paddingLeft: "6px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.55rem",
                            color: "#94A3B8",
                          }}
                        >
                          {project.url.replace("https://", "")}
                        </span>
                      </div>
                    </div>
                    {/* Browser content preview */}
                    <div
                      style={{
                        padding: "12px",
                        background: project.bg,
                        minHeight: "80px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <div
                        style={{
                          height: "10px",
                          width: "60%",
                          borderRadius: "4px",
                          background: project.color,
                          opacity: 0.7,
                        }}
                      />
                      <div
                        style={{
                          height: "7px",
                          width: "85%",
                          borderRadius: "4px",
                          background: "rgba(148,163,184,0.4)",
                        }}
                      />
                      <div
                        style={{
                          height: "7px",
                          width: "70%",
                          borderRadius: "4px",
                          background: "rgba(148,163,184,0.3)",
                        }}
                      />
                      <div
                        style={{
                          display: "flex",
                          gap: "6px",
                          marginTop: "4px",
                        }}
                      >
                        {[1, 2, 3].map((b) => (
                          <div
                            key={b}
                            style={{
                              flex: 1,
                              height: "28px",
                              borderRadius: "5px",
                              background: `${project.color}${20 + b * 10}`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Category badge overlay */}
                  <div
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      background: "rgba(255,255,255,0.9)",
                      backdropFilter: "blur(8px)",
                      border: `1px solid ${project.color}30`,
                      borderRadius: "100px",
                      padding: "4px 10px",
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      color: project.color,
                    }}
                  >
                    {project.category === "Web Application" ? (
                      <Layout size={10} />
                    ) : (
                      <Globe size={10} />
                    )}
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "20px" }}>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "#0F172A",
                      marginBottom: "6px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.82rem",
                      color: "#64748B",
                      lineHeight: 1.6,
                      marginBottom: "16px",
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                      marginBottom: "16px",
                    }}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: project.accent,
                          color: project.color,
                          border: `1px solid ${project.color}25`,
                          borderRadius: "6px",
                          padding: "3px 10px",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`visit-${project.id}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "10px 18px",
                      borderRadius: "12px",
                      background: `linear-gradient(135deg, ${project.color}, ${project.color}cc)`,
                      color: "white",
                      textDecoration: "none",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      boxShadow: `0 4px 12px ${project.color}30`,
                      transition: "all 0.25s ease",
                      width: "100%",
                      justifyContent: "center",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform =
                        "translateY(-2px)";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                        `0 8px 20px ${project.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform =
                        "translateY(0)";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                        `0 4px 12px ${project.color}30`;
                    }}
                  >
                    <ExternalLink size={14} />
                    Visit Website
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .portfolio-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
