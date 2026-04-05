// @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

// *, *::before, *::after {
//   box-sizing: border-box;
//   margin: 0;
//   padding: 0;
// }

// :root {
//   /* Light mode */
//   --bg-primary: #f5f5f7;
//   --bg-secondary: #ffffff;
//   --bg-tertiary: #e8e8ed;
//   --text-primary: #1d1d1f;
//   --text-secondary: #6e6e73;
//   --text-tertiary: #86868b;
//   --accent-blue: #2563eb;
//   --accent-purple: #7c3aed;
//   --accent-gradient: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
//   --glass-bg: rgba(255, 255, 255, 0.72);
//   --glass-border: rgba(255, 255, 255, 0.4);
//   --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
//   --card-bg: rgba(255, 255, 255, 0.8);
//   --card-border: rgba(0, 0, 0, 0.06);
//   --nav-bg: rgba(245, 245, 247, 0.85);
//   --shadow-sm: 0 2px 8px rgba(0,0,0,0.06);
//   --shadow-md: 0 8px 24px rgba(0,0,0,0.10);
//   --shadow-lg: 0 24px 64px rgba(0,0,0,0.12);
//   --glow-blue: 0 0 40px rgba(37, 99, 235, 0.25);
//   --glow-purple: 0 0 40px rgba(124, 58, 237, 0.25);
//   --radius-sm: 12px;
//   --radius-md: 18px;
//   --radius-lg: 24px;
//   --radius-xl: 32px;
//   --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
//   --transition-med: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//   --transition-slow: 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//   --font-display: 'Syne', sans-serif;
//   --font-body: 'DM Sans', sans-serif;
// }

// [data-theme="dark"] {
//   --bg-primary: #000000;
//   --bg-secondary: #1c1c1e;
//   --bg-tertiary: #2c2c2e;
//   --text-primary: #f5f5f7;
//   --text-secondary: #aeaeb2;
//   --text-tertiary: #636366;
//   --glass-bg: rgba(28, 28, 30, 0.72);
//   --glass-border: rgba(255, 255, 255, 0.1);
//   --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
//   --card-bg: rgba(28, 28, 30, 0.8);
//   --card-border: rgba(255, 255, 255, 0.08);
//   --nav-bg: rgba(0, 0, 0, 0.85);
//   --shadow-sm: 0 2px 8px rgba(0,0,0,0.3);
//   --shadow-md: 0 8px 24px rgba(0,0,0,0.4);
//   --shadow-lg: 0 24px 64px rgba(0,0,0,0.5);
//   --glow-blue: 0 0 60px rgba(37, 99, 235, 0.4);
//   --glow-purple: 0 0 60px rgba(124, 58, 237, 0.4);
// }

// html {
//   scroll-behavior: smooth;
//   overflow-x: hidden;
// }

// body {
//   font-family: var(--font-body);
//   background-color: var(--bg-primary);
//   color: var(--text-primary);
//   line-height: 1.6;
//   overflow-x: hidden;
//   transition: background-color 0.4s ease, color 0.4s ease;
//   cursor: none;
// }

// /* Custom Cursor */
// .cursor {
//   position: fixed;
//   pointer-events: none;
//   z-index: 10000;
//   mix-blend-mode: difference;
// }

// .cursor-dot {
//   width: 8px;
//   height: 8px;
//   background: var(--text-primary);
//   border-radius: 50%;
//   transform: translate(-50%, -50%);
// }

// .cursor-ring {
//   width: 36px;
//   height: 36px;
//   border: 1.5px solid var(--text-primary);
//   border-radius: 50%;
//   transform: translate(-50%, -50%);
//   transition: width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
// }

// .cursor-ring.expanded {
//   width: 60px;
//   height: 60px;
//   opacity: 0.5;
// }

// /* Typography */
// h1, h2, h3, h4, h5, h6 {
//   font-family: var(--font-display);
//   font-weight: 700;
//   line-height: 1.1;
//   letter-spacing: -0.02em;
// }

// h1 { font-size: clamp(2.5rem, 6vw, 5rem); }
// h2 { font-size: clamp(2rem, 4vw, 3.5rem); }
// h3 { font-size: clamp(1.25rem, 2.5vw, 1.75rem); }

// p { font-family: var(--font-body); }

// a {
//   color: inherit;
//   text-decoration: none;
// }

// /* Scrollbar */
// ::-webkit-scrollbar {
//   width: 6px;
// }
// ::-webkit-scrollbar-track {
//   background: var(--bg-primary);
// }
// ::-webkit-scrollbar-thumb {
//   background: var(--text-tertiary);
//   border-radius: 3px;
// }

// /* Glass card utility */
// .glass-card {
//   background: var(--glass-bg);
//   backdrop-filter: blur(20px) saturate(180%);
//   -webkit-backdrop-filter: blur(20px) saturate(180%);
//   border: 1px solid var(--glass-border);
//   border-radius: var(--radius-lg);
//   box-shadow: var(--glass-shadow);
// }

// /* Gradient text */
// .gradient-text {
//   background: var(--accent-gradient);
//   -webkit-background-clip: text;
//   -webkit-text-fill-color: transparent;
//   background-clip: text;
// }

// /* Section styles */
// .section {
//   padding: 120px 0;
//   position: relative;
// }

// .container {
//   max-width: 1200px;
//   margin: 0 auto;
//   padding: 0 24px;
// }

// /* Noise texture overlay */
// body::before {
//   content: '';
//   position: fixed;
//   top: 0; left: 0;
//   width: 100%; height: 100%;
//   opacity: 0.025;
//   pointer-events: none;
//   z-index: 9999;
//   background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
//   background-repeat: repeat;
//   background-size: 128px 128px;
// }

// /* Animations */
// @keyframes float {
//   0%, 100% { transform: translateY(0px); }
//   50% { transform: translateY(-12px); }
// }

// @keyframes pulse-glow {
//   0%, 100% { opacity: 0.5; }
//   50% { opacity: 1; }
// }

// @keyframes spin-slow {
//   from { transform: rotate(0deg); }
//   to { transform: rotate(360deg); }
// }

// @keyframes gradient-shift {
//   0% { background-position: 0% 50%; }
//   50% { background-position: 100% 50%; }
//   100% { background-position: 0% 50%; }
// }

// /* Magnetic button base */
// .magnetic-btn {
//   cursor: none;
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;
//   gap: 8px;
//   font-family: var(--font-display);
//   font-weight: 600;
//   font-size: 0.95rem;
//   letter-spacing: -0.01em;
//   border: none;
//   outline: none;
//   transition: all var(--transition-med);
//   position: relative;
//   overflow: hidden;
// }

// .btn-primary {
//   background: var(--accent-gradient);
//   color: white;
//   padding: 14px 32px;
//   border-radius: 50px;
//   box-shadow: var(--glow-blue);
// }

// .btn-primary::before {
//   content: '';
//   position: absolute;
//   top: 0; left: -100%;
//   width: 100%; height: 100%;
//   background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
//   transition: left 0.5s ease;
// }

// .btn-primary:hover::before {
//   left: 100%;
// }

// .btn-secondary {
//   background: var(--glass-bg);
//   backdrop-filter: blur(20px);
//   color: var(--text-primary);
//   padding: 13px 30px;
//   border-radius: 50px;
//   border: 1px solid var(--glass-border);
// }

// /* Selection */
// ::selection {
//   background: rgba(37, 99, 235, 0.2);
//   color: var(--text-primary);
// }

// /* Mobile */
// @media (max-width: 768px) {
//   .section { padding: 80px 0; }
//   body { cursor: auto; }
//   .cursor { display: none; }
// }

// 'use client';

// import { useEffect } from 'react';

// export default function CustomCursor() {
//   useEffect(() => {
//     const dot = document.querySelector('.cursor-dot');
//     const ring = document.querySelector('.cursor-ring');

//     const moveCursor = (e) => {
//       if (dot) {
//         dot.style.left = `${e.clientX}px`;
//         dot.style.top = `${e.clientY}px`;
//       }

//       if (ring) {
//         ring.style.left = `${e.clientX}px`;
//         ring.style.top = `${e.clientY}px`;
//       }
//     };

//     window.addEventListener('mousemove', moveCursor);

//     return () => window.removeEventListener('mousemove', moveCursor);
//   }, []);

//   return (
//     <>
//       <div className="cursor-dot"></div>
//       <div className="cursor-ring"></div>
//     </>
//   );
// }

"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    const moveCursor = (e) => {
      if (dot) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }

      if (ring) {
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
    </>
  );
}