"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe,
  LayoutDashboard,
  Bot,
  Cpu,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: "service-webdev",
    icon: Globe,
    title: "Web Development",
    description:
      "Membangun website profesional yang modern, cepat, dan responsif untuk kebutuhan bisnis Anda.",
    items: ["Company Profile", "Landing Page", "Business Website"],
    color: "#2563EB",
    gradient: "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
    iconBg: "linear-gradient(135deg, #2563EB, #3B82F6)",
  },
  {
    id: "service-webapp",
    icon: LayoutDashboard,
    title: "Web Applications",
    description:
      "Aplikasi web yang powerful dan scalable untuk mendukung operasional dan pertumbuhan bisnis.",
    items: ["LMS", "Dashboard", "Management System", "Information System"],
    color: "#7C3AED",
    gradient: "linear-gradient(135deg, #F5F3FF, #EDE9FE)",
    iconBg: "linear-gradient(135deg, #7C3AED, #8B5CF6)",
  },
  {
    id: "service-automation",
    icon: Bot,
    title: "Automation",
    description:
      "Otomatisasi proses bisnis untuk meningkatkan efisiensi dan mengurangi pekerjaan manual.",
    items: ["WhatsApp Bot", "Discord Bot", "Workflow Automation"],
    color: "#0891B2",
    gradient: "linear-gradient(135deg, #ECFEFF, #CFFAFE)",
    iconBg: "linear-gradient(135deg, #0891B2, #06B6D4)",
  },
  {
    id: "service-iot",
    icon: Cpu,
    title: "IoT Solutions",
    description:
      "Solusi IoT inovatif untuk monitoring, kontrol, dan integrasi perangkat pintar secara real-time.",
    items: [
      "Monitoring System",
      "Smart Device Integration",
      "Real-Time Dashboard",
    ],
    color: "#059669",
    gradient: "linear-gradient(135deg, #ECFDF5, #D1FAE5)",
    iconBg: "linear-gradient(135deg, #059669, #10B981)",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="services"
      style={{
        padding: "100px 0",
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 50%, #EFF6FF 100%)",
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
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <span className="badge" style={{ marginBottom: "20px" }}>
            Our Services
          </span>
          <h2
            className="section-title"
            style={{ marginBottom: "16px" }}
          >
            Solusi Digital yang{" "}
            <span className="gradient-text">Kami Tawarkan</span>
          </h2>
          <p
            className="section-subtitle"
            style={{ margin: "0 auto" }}
          >
            Dari website hingga sistem otomatisasi, kami menghadirkan solusi
            teknologi yang tepat untuk setiap kebutuhan bisnis.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
          className="services-grid"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                whileHover={{ y: -8 }}
                style={{
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(74,144,255,0.1)",
                  borderRadius: "24px",
                  padding: "32px 24px",
                  cursor: "default",
                  transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                  boxShadow: "0 2px 16px rgba(74,144,255,0.06)",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    `${service.color}40`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 16px 48px ${service.color}18`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor =
                    "rgba(74,144,255,0.1)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 2px 16px rgba(74,144,255,0.06)";
                }}
              >
                {/* Background gradient */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "120px",
                    height: "120px",
                    borderRadius: "0 24px 0 100%",
                    background: service.gradient,
                    opacity: 0.5,
                  }}
                />

                {/* Icon */}
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    background: service.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                    boxShadow: `0 8px 20px ${service.color}30`,
                  }}
                >
                  <Icon size={26} color="white" strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    color: "#0F172A",
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "#64748B",
                    lineHeight: 1.6,
                    marginBottom: "20px",
                  }}
                >
                  {service.description}
                </p>

                {/* Items */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {service.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: service.color,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: "0.82rem",
                          color: "#475569",
                          fontWeight: 500,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Learn more */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginTop: "24px",
                    color: service.color,
                    fontSize: "0.82rem",
                    fontWeight: 600,
                  }}
                >
                  Learn more
                  <ArrowRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
