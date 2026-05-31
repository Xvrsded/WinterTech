"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, Server, Cpu, GitBranch } from "lucide-react";

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Layers,
    color: "#2563EB",
    bg: "rgba(37,99,235,0.06)",
    techs: [
      {
        name: "Next.js",
        icon: "▲",
        iconColor: "#000",
        level: 90,
        desc: "Framework utama untuk web apps & SSR",
      },
      {
        name: "React",
        icon: "⚛",
        iconColor: "#61DAFB",
        level: 92,
        desc: "Library UI untuk antarmuka interaktif",
      },
      {
        name: "TypeScript",
        icon: "TS",
        iconColor: "#3178C6",
        level: 85,
        desc: "Typed JavaScript untuk kode lebih aman",
      },
      {
        name: "Tailwind CSS",
        icon: "✦",
        iconColor: "#06B6D4",
        level: 88,
        desc: "Utility-first CSS framework",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & DB",
    icon: Server,
    color: "#059669",
    bg: "rgba(5,150,105,0.06)",
    techs: [
      {
        name: "Node.js",
        icon: "⬡",
        iconColor: "#339933",
        level: 82,
        desc: "Runtime JS untuk server-side logic",
      },
      {
        name: "Supabase",
        icon: "⚡",
        iconColor: "#3ECF8E",
        level: 80,
        desc: "Backend-as-a-service berbasis PostgreSQL",
      },
      {
        name: "PostgreSQL",
        icon: "🐘",
        iconColor: "#336791",
        level: 78,
        desc: "Database relasional open-source",
      },
      {
        name: "Laravel",
        icon: "🔴",
        iconColor: "#FF2D20",
        level: 75,
        desc: "PHP framework untuk web app scalable",
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    icon: GitBranch,
    color: "#7C3AED",
    bg: "rgba(124,58,237,0.06)",
    techs: [
      {
        name: "Git",
        icon: "⎇",
        iconColor: "#F05032",
        level: 90,
        desc: "Version control & kolaborasi tim",
      },
      {
        name: "Docker",
        icon: "🐋",
        iconColor: "#2496ED",
        level: 72,
        desc: "Containerisasi untuk deployment konsisten",
      },
      {
        name: "GitHub Actions",
        icon: "⚙",
        iconColor: "#6E40C9",
        level: 68,
        desc: "CI/CD pipeline otomatis",
      },
    ],
  },
  {
    id: "iot",
    label: "IoT & Embedded",
    icon: Cpu,
    color: "#DC2626",
    bg: "rgba(220,38,38,0.06)",
    techs: [
      {
        name: "ESP32",
        icon: "⚙",
        iconColor: "#E7352C",
        level: 76,
        desc: "Mikrokontroler untuk IoT & otomasi",
      },
      {
        name: "MQTT",
        icon: "📡",
        iconColor: "#660099",
        level: 70,
        desc: "Protokol messaging untuk perangkat IoT",
      },
    ],
  },
];

function ProficiencyBar({
  level,
  color,
  active,
  delay,
}: {
  level: number;
  color: string;
  active: boolean;
  delay: number;
}) {
  return (
    <div
      style={{
        background: "rgba(0,0,0,0.06)",
        borderRadius: "100px",
        height: "4px",
        overflow: "hidden",
        marginTop: "8px",
      }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={active ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1.2, ease: "easeOut", delay }}
        style={{
          height: "100%",
          background: `linear-gradient(90deg, ${color}, ${color}99)`,
          borderRadius: "100px",
        }}
      />
    </div>
  );
}

export default function TechStack() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="techstack"
      style={{
        padding: "100px 0 110px",
        background: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 15% 50%, rgba(37,99,235,0.05) 0%, transparent 45%),
            radial-gradient(circle at 85% 30%, rgba(124,58,237,0.04) 0%, transparent 40%)
          `,
          pointerEvents: "none",
        }}
      />

      <div className="container-site" ref={ref} style={{ position: "relative" }}>
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <span className="badge" style={{ marginBottom: "20px" }}>
            Tech Stack
          </span>
          <h2 className="section-title" style={{ marginBottom: "16px" }}>
            Teknologi yang{" "}
            <span className="gradient-text">Kami Gunakan</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Stack modern yang telah terbukti — dipilih berdasarkan kebutuhan
            nyata, bukan sekadar tren.
          </p>
        </motion.div>

        {/* ── Category grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "24px",
          }}
          className="tech-cat-grid"
        >
          {categories.map((cat, ci) => {
            const CatIcon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: ci * 0.1 }}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid rgba(74,144,255,0.1)",
                  borderRadius: "22px",
                  padding: "28px",
                  boxShadow: "0 4px 20px rgba(74,144,255,0.06)",
                  transition: "box-shadow 0.3s ease",
                }}
                whileHover={{
                  boxShadow: "0 12px 40px rgba(74,144,255,0.12)",
                  y: -3,
                }}
              >
                {/* Category header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "22px",
                    paddingBottom: "16px",
                    borderBottom: `1px solid ${cat.bg.replace("0.06", "0.15")}`,
                  }}
                >
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: cat.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <CatIcon size={18} color={cat.color} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 800,
                        color: "#0F172A",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {cat.label}
                    </div>
                    <div
                      style={{ fontSize: "0.7rem", color: "#94A3B8", fontWeight: 500 }}
                    >
                      {cat.techs.length} teknologi
                    </div>
                  </div>
                </div>

                {/* Tech items */}
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {cat.techs.map((tech, ti) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: ci * 0.1 + ti * 0.07 + 0.2,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "2px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "1rem",
                              color: tech.iconColor,
                              fontWeight: 700,
                              lineHeight: 1,
                              width: "22px",
                              textAlign: "center",
                            }}
                          >
                            {tech.icon}
                          </span>
                          <div>
                            <div
                              style={{
                                fontSize: "0.83rem",
                                fontWeight: 700,
                                color: "#1E293B",
                                letterSpacing: "-0.01em",
                              }}
                            >
                              {tech.name}
                            </div>
                            <div
                              style={{
                                fontSize: "0.68rem",
                                color: "#94A3B8",
                                fontWeight: 400,
                              }}
                            >
                              {tech.desc}
                            </div>
                          </div>
                        </div>
                        <span
                          style={{
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            color: cat.color,
                            background: cat.bg,
                            padding: "2px 8px",
                            borderRadius: "100px",
                            flexShrink: 0,
                          }}
                        >
                          {tech.level}%
                        </span>
                      </div>
                      <ProficiencyBar
                        level={tech.level}
                        color={cat.color}
                        active={inView}
                        delay={ci * 0.1 + ti * 0.07 + 0.4}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Bottom callout ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            marginTop: "40px",
            padding: "28px 36px",
            background:
              "linear-gradient(135deg, rgba(37,99,235,0.05) 0%, rgba(96,165,250,0.08) 100%)",
            borderRadius: "20px",
            border: "1px solid rgba(74,144,255,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                fontSize: "2rem",
                lineHeight: 1,
              }}
            >
              🛠️
            </div>
            <div>
              <div
                style={{
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: "#0F172A",
                  marginBottom: "4px",
                }}
              >
                Selalu Mengikuti Perkembangan Teknologi
              </div>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#64748B",
                  lineHeight: 1.6,
                  margin: 0,
                  maxWidth: "520px",
                }}
              >
                Stack kami terus diperbarui — kami memilih teknologi berdasarkan{" "}
                <strong style={{ color: "#2563EB" }}>
                  performa, keamanan, dan kemudahan maintenance
                </strong>{" "}
                jangka panjang, bukan hanya tren sesaat.
              </p>
            </div>
          </div>

          {/* Quick stats */}
          <div
            style={{
              display: "flex",
              gap: "24px",
              flexShrink: 0,
            }}
            className="tech-stats"
          >
            {[
              { value: "10+", label: "Teknologi" },
              { value: "4", label: "Kategori" },
              { value: "3+", label: "Tahun Exp" },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: 900,
                    color: "#2563EB",
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontSize: "0.65rem",
                    color: "#94A3B8",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginTop: "3px",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .tech-cat-grid { grid-template-columns: 1fr !important; }
          .tech-stats { display: none !important; }
        }
      `}</style>
    </section>
  );
}
