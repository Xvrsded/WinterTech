"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Database, Cpu, TrendingUp } from "lucide-react";

const cards = [
  {
    icon: Database,
    title: "One Ecosystem",
    desc: "Semua solusi terintegrasi dalam satu platform",
    color: "#2563EB", // Primary Blue
    bg: "#EFF6FF",
  },
  {
    icon: Cpu,
    title: "AI Powered",
    desc: "Didukung AI untuk keputusan berbasis data",
    color: "#3B82F6", // Light Blue
    bg: "#DBEAFE",
  },
  {
    icon: TrendingUp,
    title: "Scalable",
    desc: "Solusi modular yang tumbuh bersama bisnis",
    color: "#60A5FA", // Cyan/Lighter Blue
    bg: "#E0F2FE",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="about"
      style={{
        padding: "120px 0",
        backgroundColor: "#FAFAFA",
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

      <div
        className="container-site"
        ref={ref}
        style={{ position: "relative", zIndex: 1, maxWidth: "1100px" }}
      >
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "72px" }}
        >
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              fontWeight: 700,
              color: "#111827",
              marginBottom: "16px",
            }}
          >
            Tentang <span style={{ color: "#2563EB" }}>WinterTech</span>
          </h2>

          <div
            style={{
              width: "48px",
              height: "4px",
              backgroundColor: "#2563EB",
              margin: "0 auto 32px",
              borderRadius: "2px",
            }}
          />

          <p
            style={{
              fontSize: "0.95rem",
              lineHeight: 1.8,
              color: "#4B5563",
              maxWidth: "760px",
              margin: "0 auto",
            }}
          >
            WinterTech adalah pionir platform digital yang telah berevolusi
            menjadi sebuah ekosistem solusi teknologi terintegrasi. Kami
            menghadirkan berbagai solusi presisi untuk industri, bisnis,
            properti premium, pendidikan, dan kehidupan cerdas berbasis data
            dengan bantuan teknologi{" "}
            <span
              style={{
                color: "#3B82F6",
                fontWeight: "bold",
                background: "#DBEAFE",
                padding: "2px 6px",
                borderRadius: "4px",
              }}
            >
              AI Automation
            </span>
            .
          </p>
        </motion.div>

        {/* Cards Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "32px",
          }}
        >
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #F3F4F6",
                  borderRadius: "20px",
                  padding: "56px 40px",
                  textAlign: "center",
                  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.04)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                whileHover={{
                  transform: "translateY(-8px)",
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
                }}
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "16px",
                    backgroundColor: card.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 32px",
                  }}
                >
                  <Icon size={28} color={card.color} strokeWidth={1.5} />
                </div>
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: card.color,
                    marginBottom: "16px",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "#6B7280",
                    lineHeight: 1.6,
                  }}
                >
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
