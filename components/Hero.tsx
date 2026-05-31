"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown, Play, Zap, Cpu, Shield, Globe } from "lucide-react";
import { useEffect, useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  }),
};

const SnowParticle = ({
  x,
  delay,
  size,
  duration,
  opacity,
}: {
  x: number;
  delay: number;
  size: number;
  duration: number;
  opacity: number;
}) => (
  <div
    style={{
      position: "absolute",
      left: `${x}%`,
      top: "-5vh",
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: "50%",
      background: "white",
      boxShadow: `0 0 ${size * 2}px rgba(255, 255, 255, 0.8)`,
      opacity: opacity,
      animation: `snowfall-hero-anim ${duration}s ${delay}s linear infinite`,
      pointerEvents: "none",
      zIndex: 5,
    }}
  />
);

type Particle = { id: number; x: number; delay: number; size: number; duration: number; opacity: number };

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate many snow particles
    setParticles(
      Array.from({ length: 120 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 5,
        size: Math.random() * 5 + 3, // slightly larger
        duration: Math.random() * 4 + 4, // falling speed
        opacity: Math.random() * 0.6 + 0.4,
      }))
    );
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        // A light winter sky gradient
        background: "linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 50%, #F0F9FF 100%)",
        paddingTop: "90px",
        paddingBottom: "80px", // added padding so scroll icon has space
      }}
    >
      {/* Soft frosty fog / clouds */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: "-10%",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.7) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      {/* Snowy Mountains Background (Smooth & Tall) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "85vh",
          pointerEvents: "none",
          zIndex: 1,
          overflow: "hidden"
        }}
      >
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "100%", position: "absolute", bottom: 0 }}
        >
          {/* Layer 1 - Farthest, Highest */}
          <path fill="#BAE6FD" opacity="0.4" d="M0,800 L0,200 C200,50 400,450 750,250 C1050,50 1250,350 1440,200 L1440,800 Z" />
          
          {/* Layer 2 - Middle Back */}
          <path fill="#7DD3FC" opacity="0.2" d="M0,800 L0,400 C300,200 500,550 850,350 C1100,150 1300,450 1440,300 L1440,800 Z" />
          
          {/* Layer 3 - Middle Front */}
          <path fill="#E0F2FE" opacity="0.9" d="M0,800 L0,550 C250,400 550,700 950,500 C1200,350 1350,600 1440,550 L1440,800 Z" />
          
          {/* Layer 4 - Closest Snow Bank */}
          <path fill="#FFFFFF" d="M0,800 L0,680 C350,580 650,850 1050,650 C1250,520 1380,680 1440,680 L1440,800 Z" />
        </svg>
      </div>

      {/* Snow Particles */}
      {particles.map((p) => (
        <SnowParticle
          key={p.id}
          x={p.x}
          delay={p.delay}
          size={p.size}
          duration={p.duration}
          opacity={p.opacity}
        />
      ))}

      <div className="container-site" style={{ position: "relative", zIndex: 10, width: "100%", textAlign: "center" }}>
        
        {/* Main Content Center Aligned */}
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center" }}>
          
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: "32px" }}>
            <span 
              className="badge" 
              style={{ 
                background: "rgba(255,255,255,0.8)", 
                borderColor: "rgba(37,99,235,0.2)",
                color: "#1E40AF",
                backdropFilter: "blur(12px)",
                padding: "8px 16px",
                fontSize: "0.85rem",
              }}
            >
              <Zap size={14} color="#2563EB" />
              Pionir Ekosistem Digital
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#0F172A",
              marginBottom: "24px",
            }}
          >
            Membangun Masa Depan{" "}
            {/* Fixed the giant blue rectangle bug by removing WebkitBackgroundClip on nested elements */}
            <div style={{ position: "relative", display: "inline-block" }}>
              <span style={{ color: "#2563EB" }}>
                Teknologi
              </span>
              <svg width="100%" height="12" viewBox="0 0 200 12" fill="none" style={{ position: "absolute", bottom: "4px", left: 0, width: "100%", zIndex: -1 }}>
                <path d="M2 10Q100 2 198 10" stroke="#93C5FD" strokeWidth="8" strokeLinecap="round" />
              </svg>
            </div>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontSize: "1.15rem",
              color: "#334155",
              lineHeight: 1.8,
              marginBottom: "48px",
              maxWidth: "600px",
              fontWeight: 500,
            }}
          >
            WinterTech menghadirkan solusi presisi melalui inovasi digital, otomatisasi cerdas, dan arsitektur software berskala enterprise untuk bisnis modern.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}
          >
            <a
              href="#portfolio"
              className="btn-primary"
              style={{
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "16px 32px",
                fontSize: "1rem",
                background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                boxShadow: "0 8px 24px rgba(37, 99, 235, 0.25)",
                border: "none",
                color: "#FFFFFF",
              }}
            >
              Lihat Karya Kami
              <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="btn-secondary"
              style={{
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "16px 32px",
                fontSize: "1rem",
                background: "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(10px)",
                color: "#1E40AF",
                border: "1px solid rgba(37, 99, 235, 0.2)",
              }}
            >
              <Play size={16} fill="currentColor" />
              Konsultasi Gratis
            </a>
          </motion.div>
        </div>

        {/* Light Theme Tech Core Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
          style={{ marginTop: "60px", position: "relative", zIndex: 10, display: "flex", justifyContent: "center" }}
        >
          <TechCoreIllustration />
        </motion.div>
      </div>

      {/* Scroll indicator - adjust zIndex so it's above mountains */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          color: "#475569",
          zIndex: 20,
        }}
      >
        <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em" }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} color="#475569" />
        </motion.div>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes snowfall-hero-anim {
          0% { transform: translateY(0vh) translateX(0) rotate(0deg); opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(110vh) translateX(30px) rotate(360deg); opacity: 0; }
        }
      `}} />
    </section>
  );
}

function TechCoreIllustration() {
  return (
    <div style={{ position: "relative", width: "300px", height: "300px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
      {/* Outer Rotating Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          width: "280px",
          height: "280px",
          border: "2px dashed rgba(59, 130, 246, 0.4)",
          borderRadius: "50%",
        }}
      />
      
      {/* Inner Rotating Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          border: "3px solid rgba(14, 165, 233, 0.5)",
          borderTopColor: "transparent",
          borderBottomColor: "transparent",
          borderRadius: "50%",
        }}
      />

      {/* Core Sphere */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 40px rgba(59,130,246,0.4)", "0 0 60px rgba(14,165,233,0.6)", "0 0 40px rgba(59,130,246,0.4)"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: "100px",
          height: "100px",
          background: "linear-gradient(135deg, #3B82F6, #0EA5E9)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          border: "4px solid white",
        }}
      >
        <Zap size={36} color="#FFFFFF" strokeWidth={2} />
      </motion.div>

      {/* Floating Elements */}
      {[ 
        { icon: Cpu, angle: 0, delay: 0, bg: "#2563EB", label: "AI Core" },
        { icon: Shield, angle: 120, delay: 0.5, bg: "#059669", label: "Secure" },
        { icon: Globe, angle: 240, delay: 1, bg: "#7C3AED", label: "Scale" }
      ].map((item, i) => (
        <motion.div
          key={i}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            width: "280px",
            height: "280px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ transform: `rotate(${item.angle}deg) translateX(140px)` }}>
            {/* Counter rotate to keep icon upright */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(59, 130, 246, 0.2)",
                borderRadius: "16px",
                padding: "8px 12px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: `0 8px 24px rgba(37,99,235,0.15)`,
              }}
            >
              <div style={{ background: item.bg, padding: "6px", borderRadius: "8px" }}>
                <item.icon size={14} color="#FFF" />
              </div>
              <span style={{ fontSize: "0.75rem", color: "#1E293B", fontWeight: 700 }}>{item.label}</span>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
