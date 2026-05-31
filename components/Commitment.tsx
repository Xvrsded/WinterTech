"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Users,
  Rocket,
  CheckCircle,
  Clock,
  Code2,
  HeartHandshake,
} from "lucide-react";

/* ─── Slow animated counter hook ─── */
function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const stepTime = 30;
    const steps = Math.ceil(duration / stepTime);
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
}

const CURRENT = 5;
const TARGET = 50;

const benefits = [
  { icon: Code2, text: "Dibangun 100% custom — tanpa template" },
  { icon: Clock, text: "Pengerjaan tepat waktu & transparan" },
  { icon: HeartHandshake, text: "Dukungan purna jual & maintenance" },
  { icon: CheckCircle, text: "Kode bersih, dokumentasi lengkap" },
];

export default function Commitment() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const count = useCountUp(CURRENT, 3500, inView);
  const progress = (count / TARGET) * 100;

  return (
    <section
      ref={ref}
      style={{
        background: "linear-gradient(150deg, #1E40AF 0%, #2563EB 45%, #1D4ED8 100%)",
        padding: "100px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position: "absolute", top: "-120px", left: "-60px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-80px", right: "-40px", width: "420px", height: "420px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Dot grid */}
      <div
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      <div className="container-site" style={{ position: "relative", zIndex: 2 }}>

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ textAlign: "center", marginBottom: "60px" }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#BFDBFE",
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "6px 16px",
              borderRadius: "100px",
              marginBottom: "22px",
            }}
          >
            Komitmen WinterTech
          </span>

          <h2
            style={{
              fontSize: "clamp(1.9rem, 4vw, 3rem)",
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.03em",
              lineHeight: 1.18,
              marginBottom: "18px",
            }}
          >
            Kami Hadir untuk Mewujudkan{" "}
            <br />
            Bisnis Digital{" "}
            <span
              style={{
                color: "#93C5FD",
                borderBottom: "3px solid rgba(147,197,253,0.5)",
                paddingBottom: "2px",
              }}
            >
              yang Berkelanjutan
            </span>
          </h2>

          <p
            style={{
              fontSize: "0.95rem",
              color: "rgba(219,234,254,0.85)",
              maxWidth: "500px",
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            Bukan sekadar membuat website — kami membangun fondasi teknologi
            yang mendukung pertumbuhan bisnis Anda jangka panjang.
          </p>
        </motion.div>

        {/* ── Cards ── */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", maxWidth: "940px", margin: "0 auto" }}
          className="commitment-grid"
        >
          {/* LEFT — value proposition */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "22px",
              padding: "36px 32px",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}
          >
            {/* Icon + title */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "46px",
                height: "46px",
                borderRadius: "13px",
                background: "rgba(255,255,255,0.18)",
                marginBottom: "20px",
              }}
            >
              <Rocket size={20} color="#fff" />
            </div>

            <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#FFFFFF", marginBottom: "10px", letterSpacing: "-0.01em" }}>
              Mengapa Memilih WinterTech?
            </h3>
            <p style={{ fontSize: "0.82rem", color: "rgba(219,234,254,0.8)", lineHeight: 1.7, marginBottom: "24px" }}>
              Kami tidak hanya mengerjakan proyek — kami menjadi mitra teknologi
              Anda. Setiap solusi dirancang khusus sesuai kebutuhan dan skala bisnis.
            </p>

            {/* Benefit list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
              {benefits.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={14} color="#93C5FD" />
                  </div>
                  <span style={{ fontSize: "0.8rem", color: "rgba(219,234,254,0.9)", fontWeight: 500 }}>
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, boxShadow: "0 12px 32px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#FFFFFF",
                color: "#1D4ED8",
                fontWeight: 700,
                fontSize: "0.85rem",
                padding: "13px 24px",
                borderRadius: "12px",
                textDecoration: "none",
                boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                width: "fit-content",
              }}
            >
              Konsultasi Gratis
              <ArrowRight size={15} />
            </motion.a>
          </motion.div>

          {/* RIGHT — animated counter card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "22px",
              padding: "36px 32px",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: "4px",
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "15px",
                background: "rgba(255,255,255,0.18)",
                border: "1px solid rgba(255,255,255,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "8px",
              }}
            >
              <Users size={22} color="#fff" strokeWidth={1.7} />
            </div>

            {/* Big counter */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 180 }}
              style={{ fontSize: "5rem", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.06em", lineHeight: 1 }}
            >
              {count}
            </motion.div>

            <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.13em", color: "#BFDBFE", textTransform: "uppercase", marginBottom: "4px" }}>
              Klien Terbantu Saat Ini
            </div>
            <p style={{ fontSize: "0.75rem", color: "rgba(219,234,254,0.7)", lineHeight: 1.5, marginBottom: "20px", maxWidth: "220px" }}>
              Dari UMKM hingga perusahaan — kami melayani bisnis di berbagai skala.
            </p>

            {/* Progress bar section */}
            <div style={{ width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.6rem", color: "rgba(219,234,254,0.7)", marginBottom: "8px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                <span>Mulai</span>
                <span>Target: {TARGET} klien</span>
              </div>

              {/* Track */}
              <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: "100px", height: "8px", overflow: "hidden" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${progress}%` } : { width: 0 }}
                  transition={{ duration: 3.5, ease: "easeOut", delay: 0.5 }}
                  style={{
                    height: "100%",
                    background: "linear-gradient(90deg, #FFFFFF, rgba(255,255,255,0.8))",
                    borderRadius: "100px",
                    boxShadow: "0 0 10px rgba(255,255,255,0.5)",
                  }}
                />
              </div>

              {/* Percentage label */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                <p style={{ fontSize: "0.62rem", color: "rgba(219,234,254,0.55)", fontStyle: "italic" }}>
                  * Setiap angka = proyek nyata yang aktif berjalan.
                </p>
                <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#BFDBFE" }}>
                  {Math.round((CURRENT / TARGET) * 100)}%
                </span>
              </div>
            </div>

            {/* Mini stats row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px",
                width: "100%",
                marginTop: "18px",
                paddingTop: "18px",
                borderTop: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              {[
                { value: "100%", label: "On-time delivery" },
                { value: "5★", label: "Rating klien" },
              ].map((s) => (
                <div key={s.label} style={{ background: "rgba(255,255,255,0.08)", borderRadius: "12px", padding: "10px 12px", textAlign: "center" }}>
                  <div style={{ fontSize: "1.1rem", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.02em" }}>{s.value}</div>
                  <div style={{ fontSize: "0.6rem", color: "rgba(219,234,254,0.65)", fontWeight: 500, marginTop: "2px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .commitment-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
