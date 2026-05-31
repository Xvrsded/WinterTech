"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MessageCircle,
  FileText,
  Palette,
  Code2,
  TestTube2,
  Rocket,
} from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Consultation",
    titleId: "step-consultation",
    desc: "Kami mulai dengan memahami kebutuhan, tujuan, dan visi bisnis Anda secara mendalam.",
    icon: MessageCircle,
    color: "#2563EB",
  },
  {
    num: "02",
    title: "Planning",
    titleId: "step-planning",
    desc: "Menyusun roadmap, arsitektur teknis, dan rencana kerja yang detail dan terstruktur.",
    icon: FileText,
    color: "#7C3AED",
  },
  {
    num: "03",
    title: "Design & Prototype",
    titleId: "step-design",
    desc: "Membuat desain UI/UX yang modern, elegan, dan sesuai identitas brand Anda.",
    icon: Palette,
    color: "#0891B2",
  },
  {
    num: "04",
    title: "Development",
    titleId: "step-development",
    desc: "Proses coding menggunakan teknologi terkini dengan standar kode yang bersih dan scalable.",
    icon: Code2,
    color: "#059669",
  },
  {
    num: "05",
    title: "Testing",
    titleId: "step-testing",
    desc: "Pengujian menyeluruh untuk memastikan performa, keamanan, dan kualitas terbaik.",
    icon: TestTube2,
    color: "#D97706",
  },
  {
    num: "06",
    title: "Deployment & Support",
    titleId: "step-deployment",
    desc: "Peluncuran ke produksi dan dukungan berkelanjutan untuk menjaga kelancaran sistem.",
    icon: Rocket,
    color: "#BE185D",
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="process"
      style={{
        padding: "100px 0",
        background:
          "linear-gradient(180deg, #EFF6FF 0%, #F8FBFF 50%, #FFFFFF 100%)",
        position: "relative",
        overflow: "hidden",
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
          style={{ textAlign: "center", marginBottom: "80px" }}
        >
          <span className="badge" style={{ marginBottom: "20px" }}>
            Our Process
          </span>
          <h2 className="section-title" style={{ marginBottom: "16px" }}>
            Bagaimana{" "}
            <span className="gradient-text">Kami Bekerja</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Proses kerja yang terstruktur dan transparan untuk memastikan hasil
            terbaik di setiap proyek.
          </p>
        </motion.div>

        {/* Steps — Desktop: horizontal, Mobile: vertical */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "32px",
          }}
          className="process-grid"
        >
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                id={step.titleId}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                style={{
                  position: "relative",
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(74,144,255,0.1)",
                  borderRadius: "24px",
                  padding: "32px 24px",
                  boxShadow: "0 4px 16px rgba(74,144,255,0.06)",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                }}
                whileHover={{
                  y: -6,
                  boxShadow: `0 16px 48px ${step.color}18`,
                  borderColor: `${step.color}30`,
                }}
              >
                {/* Number watermark */}
                <div
                  style={{
                    position: "absolute",
                    top: "-10px",
                    right: "16px",
                    fontSize: "5rem",
                    fontWeight: 900,
                    color: `${step.color}08`,
                    letterSpacing: "-0.05em",
                    lineHeight: 1,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}
                >
                  {step.num}
                </div>

                {/* Top bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: `linear-gradient(90deg, ${step.color}, transparent)`,
                  }}
                />

                {/* Step number badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: `${step.color}15`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={20} color={step.color} strokeWidth={1.8} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: step.color,
                      letterSpacing: "0.05em",
                    }}
                  >
                    STEP {step.num}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "#0F172A",
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "#64748B",
                    lineHeight: 1.7,
                  }}
                >
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
