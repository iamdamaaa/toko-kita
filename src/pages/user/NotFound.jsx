import React from "react";
import { Link, useNavigate } from "react-router";

function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-screen w-full bg-[var(--bg-cream)] text-[var(--text-charcoal)] flex flex-col items-center justify-center px-4 py-10 sm:py-12 overflow-hidden selection:bg-[var(--accent-mustard)] selection:text-[var(--text-charcoal)]">
      {/* Custom Keyframe Animations untuk nuansa hidup */}
      <style>{`
        @keyframes floatZeroG {
          0%, 100% { transform: translate(135px, 150px) rotate(-2deg); }
          50% { transform: translate(135px, 136px) rotate(2deg); }
        }
        @keyframes floatBot {
          0%, 100% { transform: translate(335px, 212px); }
          50% { transform: translate(335px, 205px); }
        }
        @keyframes radarPulse {
          0% { transform: scale(0.8); opacity: 0.9; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-astronaut {
          animation: floatZeroG 5s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .animate-robot {
          animation: floatBot 3.2s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .animate-radar {
          animation: radarPulse 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .animate-orbit {
          animation: spinSlow 24s linear infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
      `}</style>

      {/* Retro Grid Background Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, #303841 1px, transparent 1px), linear-gradient(to bottom, #303841 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Retro Sunburst Circle di belakang konten */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full bg-[var(--accent-mustard)]/25 border-2 border-dashed border-[var(--text-charcoal)]/30 animate-orbit"
      />

      {/* Main Retro Card Container */}
      <div className="relative z-10 max-w-5xl w-full bg-[var(--bg-cream)] border-4 border-[var(--text-charcoal)] shadow-[6px_6px_0px_var(--text-charcoal)] sm:shadow-[8px_8px_0px_var(--text-charcoal)] p-5 sm:p-8 lg:p-10">
        {/* Top Retro Terminal Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--text-charcoal)] pb-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[var(--accent-rust)] border border-[var(--text-charcoal)]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[var(--accent-mustard)] border border-[var(--text-charcoal)]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[var(--accent-teal)] border border-[var(--text-charcoal)]" />
          </div>
          <span className="font-mono text-[11px] sm:text-sm font-bold tracking-widest uppercase px-2.5 py-0.5 bg-[var(--text-charcoal)] text-[var(--accent-mustard)]">
            ERR_SECTOR_404 // LOST IN URL
          </span>
        </div>

        {/* Grid Layout: Kiri Teks, Kanan Ilustrasi Astronot & Robot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Kolom Kiri: Copywriting & Action Buttons */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-4 sm:space-y-5 order-2 lg:order-1">
            <div className="inline-block px-3 py-1 text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-[var(--accent-teal)] text-[var(--text-charcoal)] border-2 border-[var(--text-charcoal)] shadow-[3px_3px_0px_var(--text-charcoal)]">
              URL Not Found
            </div>

            <h1
              style={{ fontFamily: "var(--font-h)" }}
              className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none text-[var(--accent-orange)] drop-shadow-[4px_4px_0px_#303841]"
            >
              404
            </h1>

            <h2
              style={{ fontFamily: "var(--font-h)" }}
              className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--text-charcoal)] leading-snug"
            >
              Opsss! you are in incorrect URL.
            </h2>

            <p
              style={{ fontFamily: "var(--font-body)" }}
              className="text-sm sm:text-base text-[var(--text-charcoal)]/85 leading-relaxed max-w-md mx-auto lg:mx-0"
            >
              The page or URL you are trying to reach is not in our records. It may have been moved or deleted, or there might be a typo in the address.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Link
                to="/"
                className="w-full sm:w-auto text-center px-6 py-3 font-bold text-sm sm:text-base bg-[var(--accent-orange)] text-[var(--bg-cream)] border-2 border-[var(--text-charcoal)] shadow-[4px_4px_0px_var(--text-charcoal)] hover:bg-[var(--accent-rust)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Back to HiTech
              </Link>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-full sm:w-auto px-6 py-3 font-bold text-sm sm:text-base bg-[var(--accent-mustard)] text-[var(--text-charcoal)] border-2 border-[var(--text-charcoal)] shadow-[4px_4px_0px_var(--text-charcoal)] hover:bg-[var(--accent-teal)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              >
                ← Previous Page
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Ilustrasi SVG Astronot & Robot Retro 90s */}
          <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
            <svg
              viewBox="0 0 460 365"
              className="w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[440px] h-auto"
              role="img"
              aria-label="Ilustrasi retro astronot melayang bersama robot pencari sinyal"
            >
              {/* Bintang & Planet Latar */}
              <circle cx="58" cy="52" r="20" fill="#E5A93B" stroke="#303841" strokeWidth="3" />
              <ellipse
                cx="58"
                cy="52"
                rx="38"
                ry="8"
                fill="none"
                stroke="#303841"
                strokeWidth="2.5"
                transform="rotate(-20 58 52)"
              />
              <path
                d="M 398 42 L 402 54 L 414 58 L 402 62 L 398 74 L 394 62 L 382 58 L 394 54 Z"
                fill="#FF5722"
                stroke="#303841"
                strokeWidth="2"
              />
              <circle cx="235" cy="34" r="4" fill="#303841" />
              <circle cx="422" cy="135" r="5" fill="#76ABAE" stroke="#303841" strokeWidth="2" />

              {/* Permukaan Bulan / Asteroid di Bawah */}
              <path
                d="M 16 350 Q 230 292 444 350 Z"
                fill="#76ABAE"
                stroke="#303841"
                strokeWidth="3.5"
              />
              {/* Kawah Bulan */}
              <ellipse cx="115" cy="336" rx="22" ry="6" fill="#303841" opacity="0.25" />
              <ellipse cx="335" cy="335" rx="30" ry="8" fill="#303841" opacity="0.25" />

              {/* ================= ROBOT PENDAMPING (KANAN BAWAH) ================= */}
              <g className="animate-robot" transform="translate(335, 212)">
                {/* Gelombang Sinyal Radar dari Antena */}
                <circle
                  cx="0"
                  cy="-36"
                  r="14"
                  fill="none"
                  stroke="#FF5722"
                  strokeWidth="2.5"
                  className="animate-radar"
                />
                {/* Antena Robot */}
                <line x1="0" y1="0" x2="0" y2="-32" stroke="#303841" strokeWidth="3.5" />
                <circle cx="0" cy="-36" r="6" fill="#FF5722" stroke="#303841" strokeWidth="2.5" />

                {/* Kepala Robot CRT Retro */}
                <rect
                  x="-34"
                  y="0"
                  width="68"
                  height="50"
                  rx="10"
                  fill="#EFE8DD"
                  stroke="#303841"
                  strokeWidth="3.5"
                />
                {/* Layar Wajah Robot */}
                <rect x="-25" y="9" width="50" height="32" rx="5" fill="#303841" />
                {/* Mata Robot Ekspresi Bingung (X dan ?) */}
                <text
                  x="-11"
                  y="30"
                  fill="#FF5722"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fontSize="16"
                  textAnchor="middle"
                >
                  X
                </text>
                <text
                  x="11"
                  y="30"
                  fill="#E5A93B"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fontSize="16"
                  textAnchor="middle"
                >
                  ?
                </text>

                {/* Badan Robot */}
                <rect
                  x="-26"
                  y="54"
                  width="52"
                  height="42"
                  rx="6"
                  fill="#E5A93B"
                  stroke="#303841"
                  strokeWidth="3.5"
                />
                {/* Panel Dada Robot */}
                <line x1="-14" y1="67" x2="14" y2="67" stroke="#303841" strokeWidth="3" />
                <line x1="-14" y1="77" x2="14" y2="77" stroke="#303841" strokeWidth="3" />
                <circle cx="0" cy="87" r="4" fill="#A63D2F" />

                {/* Tangan Robot */}
                <path
                  d="M -26 64 L -46 52"
                  stroke="#303841"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="-48" cy="50" r="6" fill="#76ABAE" stroke="#303841" strokeWidth="2.5" />

                <path
                  d="M 26 64 L 46 78"
                  stroke="#303841"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="80" r="6" fill="#76ABAE" stroke="#303841" strokeWidth="2.5" />

                {/* Roda / Kaki Rover Robot */}
                <rect
                  x="-32"
                  y="96"
                  width="64"
                  height="16"
                  rx="8"
                  fill="#303841"
                />
                <circle cx="-18" cy="104" r="4" fill="#EFE8DD" />
                <circle cx="0" cy="104" r="4" fill="#EFE8DD" />
                <circle cx="18" cy="104" r="4" fill="#EFE8DD" />
              </g>

              {/* ================= ASTRONOT MELAYANG (KIRI TENGAH) ================= */}
              <g className="animate-astronaut" transform="translate(135, 150)">
                {/* Tali Pengaman Melayang */}
                <path
                  d="M -45 35 C -82 65, -90 115, -62 148"
                  fill="none"
                  stroke="#303841"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                />

                {/* Jetpack / Ransel Astronot */}
                <rect
                  x="-46"
                  y="-25"
                  width="92"
                  height="84"
                  rx="14"
                  fill="#A63D2F"
                  stroke="#303841"
                  strokeWidth="3.5"
                />

                {/* Kaki Kiri */}
                <g transform="translate(-20, 62) rotate(16)">
                  <rect
                    x="-13"
                    y="0"
                    width="26"
                    height="46"
                    rx="11"
                    fill="#EFE8DD"
                    stroke="#303841"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M -15 40 L 15 40 L 18 56 L -18 56 Z"
                    fill="#303841"
                  />
                </g>

                {/* Kaki Kanan */}
                <g transform="translate(22, 58) rotate(-20)">
                  <rect
                    x="-13"
                    y="0"
                    width="26"
                    height="44"
                    rx="11"
                    fill="#EFE8DD"
                    stroke="#303841"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M -15 38 L 15 38 L 18 54 L -18 54 Z"
                    fill="#303841"
                  />
                </g>

                {/* Badan Astronot */}
                <rect
                  x="-36"
                  y="-12"
                  width="72"
                  height="80"
                  rx="22"
                  fill="#EFE8DD"
                  stroke="#303841"
                  strokeWidth="3.5"
                />

                {/* Modul Kontrol Dada */}
                <rect
                  x="-20"
                  y="6"
                  width="40"
                  height="28"
                  rx="5"
                  fill="#E5A93B"
                  stroke="#303841"
                  strokeWidth="3"
                />
                <circle cx="-8" cy="16" r="3.5" fill="#FF5722" />
                <circle cx="6" cy="16" r="3.5" fill="#76ABAE" />
                <line x1="-12" y1="26" x2="12" y2="26" stroke="#303841" strokeWidth="2.5" />

                {/* Sabuk */}
                <rect x="-36" y="46" width="72" height="11" fill="#303841" />
                <rect
                  x="-9"
                  y="44"
                  width="18"
                  height="15"
                  rx="3"
                  fill="#FF5722"
                  stroke="#303841"
                  strokeWidth="2"
                />

                {/* Tangan Kiri (Menggaruk kepala / bingung) */}
                <g transform="translate(-38, -2) rotate(35)">
                  <rect
                    x="-46"
                    y="-10"
                    width="48"
                    height="22"
                    rx="11"
                    fill="#EFE8DD"
                    stroke="#303841"
                    strokeWidth="3.5"
                  />
                  <circle
                    cx="-48"
                    cy="1"
                    r="11"
                    fill="#FF5722"
                    stroke="#303841"
                    strokeWidth="3"
                  />
                </g>

                {/* Tangan Kanan (Melambai ke arah Robot) */}
                <g transform="translate(38, 2) rotate(-20)">
                  <rect
                    x="-2"
                    y="-10"
                    width="48"
                    height="22"
                    rx="11"
                    fill="#EFE8DD"
                    stroke="#303841"
                    strokeWidth="3.5"
                  />
                  <circle
                    cx="48"
                    cy="1"
                    r="11"
                    fill="#FF5722"
                    stroke="#303841"
                    strokeWidth="3"
                  />
                </g>

                {/* Helm Astronot */}
                <g transform="translate(0, -48)">
                  <circle
                    cx="0"
                    cy="0"
                    r="38"
                    fill="#EFE8DD"
                    stroke="#303841"
                    strokeWidth="3.5"
                  />
                  {/* Telinga Helm */}
                  <rect
                    x="-43"
                    y="-10"
                    width="8"
                    height="20"
                    rx="4"
                    fill="#FF5722"
                    stroke="#303841"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="35"
                    y="-10"
                    width="8"
                    height="20"
                    rx="4"
                    fill="#FF5722"
                    stroke="#303841"
                    strokeWidth="2.5"
                  />
                  {/* Visor Kaca Helm */}
                  <rect
                    x="-28"
                    y="-18"
                    width="56"
                    height="38"
                    rx="18"
                    fill="#303841"
                    stroke="#303841"
                    strokeWidth="3"
                  />
                  {/* Kilauan Kaca Visor */}
                  <path
                    d="M -18 -9 C -8 -14 8 -14 18 -9"
                    fill="none"
                    stroke="#76ABAE"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="-19" cy="-2" r="2" fill="#EFE8DD" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </main>
  );
}

export default NotFound;