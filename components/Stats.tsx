"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FolderGit2, Globe, Code2, CheckCircle2, TrendingUp, Clock, Layers, Star } from "lucide-react";

const stats = [
  {
    id: "stat-projects",
    value: "5+",
    label: "Projects Completed",
    icon: FolderGit2,
    color: "#2563EB",
    bg: "rgba(37,99,235,0.08)",
    borderColor: "rgba(37,99,235,0.2)",
    desc: "Delivered on time, sesuai kebutuhan klien",
    trend: "+2 tahun ini",
    trendIcon: TrendingUp,
    progress: 85,
    tags: ["Next.js", "Laravel", "React"],
    detail: "Dari startup hingga skala enterprise",
  },
  {
    id: "stat-webapps",
    value: "3",
    label: "Web Applications",
    icon: Globe,
    color: "#7C3AED",
    bg: "rgba(124,58,237,0.08)",
    borderColor: "rgba(124,58,237,0.2)",
    desc: "Platform scalable yang aktif digunakan",
    trend: "Live & running",
    trendIcon: Star,
    progress: 100,
    tags: ["SaaS", "Dashboard", "API"],
    detail: "Sistem manajemen & otomatisasi bisnis",
  },
  {
    id: "stat-websites",
    value: "2",
    label: "Business Websites",
    icon: Code2,
    color: "#0891B2",
    bg: "rgba(8,145,178,0.08)",
    borderColor: "rgba(8,145,178,0.2)",
    desc: "Profil perusahaan premium & modern",
    trend: "SEO-optimized",
    trendIcon: Layers,
    progress: 70,
    tags: ["Landing Page", "CMS", "SEO"],
    detail: "Desain custom, performa tinggi",
  },
  {
    id: "stat-custom",
    value: "100%",
    label: "Custom Development",
    icon: CheckCircle2,
    color: "#059669",
    bg: "rgba(5,150,105,0.08)",
    borderColor: "rgba(5,150,105,0.2)",
    desc: "Nol template — semua dibangun dari awal",
    trend: "No copy-paste",
    trendIcon: Clock,
    progress: 100,
    tags: ["Tailored", "Scalable", "Maintainable"],
    detail: "Kode bersih, dokumentasi lengkap",
  },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="stats"
      style={{
        padding: "96px 0",
        background: "linear-gradient(180deg, #F8FBFF 0%, #FFFFFF 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(74,144,255,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(147,197,253,0.06) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-site" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "56px" }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#2563EB",
              background: "rgba(37,99,235,0.08)",
              padding: "6px 14px",
              borderRadius: "100px",
              marginBottom: "14px",
            }}
          >
            Angka Nyata
          </span>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 900,
              color: "#0F172A",
              letterSpacing: "-0.03em",
              marginBottom: "12px",
            }}
          >
            Pencapaian yang Bisa Dibuktikan
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#64748B", maxWidth: "480px", margin: "0 auto" }}>
            Setiap angka mewakili proyek nyata yang sudah berjalan — bukan estimasi.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            const TrendIcon = stat.trendIcon;
            return (
              <motion.div
                key={stat.id}
                id={stat.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={
                  inView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 40, scale: 0.95 }
                }
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                style={{
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: `1px solid ${stat.borderColor}`,
                  borderRadius: "20px",
                  padding: "28px 22px 22px",
                  textAlign: "left",
                  boxShadow: "0 4px 24px rgba(74,144,255,0.07)",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0px",
                }}
                whileHover={{
                  y: -6,
                  boxShadow: `0 16px 48px ${stat.bg.replace("0.08", "0.2")}`,
                  borderColor: stat.color,
                }}
              >
                {/* Top gradient bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: `linear-gradient(90deg, ${stat.color}, transparent)`,
                  }}
                />

                {/* Header: icon + trend badge */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "18px",
                  }}
                >
                  <div
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "13px",
                      background: stat.bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={22} color={stat.color} strokeWidth={1.8} />
                  </div>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      color: stat.color,
                      background: stat.bg,
                      padding: "4px 10px",
                      borderRadius: "100px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <TrendIcon size={10} />
                    {stat.trend}
                  </span>
                </div>

                {/* Value */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={
                    inView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: i * 0.12 + 0.2,
                    type: "spring",
                    stiffness: 200,
                  }}
                  style={{
                    fontSize: "2.8rem",
                    fontWeight: 900,
                    letterSpacing: "-0.05em",
                    color: stat.color,
                    lineHeight: 1,
                    marginBottom: "6px",
                  }}
                >
                  {stat.value}
                </motion.div>

                {/* Label */}
                <div
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: 700,
                    color: "#0F172A",
                    marginBottom: "4px",
                  }}
                >
                  {stat.label}
                </div>

                {/* Description */}
                <div
                  style={{
                    fontSize: "0.72rem",
                    color: "#64748B",
                    fontWeight: 400,
                    lineHeight: 1.5,
                    marginBottom: "14px",
                  }}
                >
                  {stat.desc}
                </div>

                {/* Progress bar */}
                <div
                  style={{
                    background: "rgba(0,0,0,0.06)",
                    borderRadius: "100px",
                    height: "5px",
                    overflow: "hidden",
                    marginBottom: "14px",
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${stat.progress}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: i * 0.12 + 0.4, ease: "easeOut" }}
                    style={{
                      height: "100%",
                      background: `linear-gradient(90deg, ${stat.color}, ${stat.color}99)`,
                      borderRadius: "100px",
                    }}
                  />
                </div>

                {/* Detail text */}
                <div
                  style={{
                    fontSize: "0.68rem",
                    color: "#94A3B8",
                    marginBottom: "12px",
                    fontStyle: "italic",
                  }}
                >
                  {stat.detail}
                </div>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {stat.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "0.6rem",
                        fontWeight: 600,
                        color: stat.color,
                        background: stat.bg,
                        padding: "3px 8px",
                        borderRadius: "6px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
