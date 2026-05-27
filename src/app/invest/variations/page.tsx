"use client";

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, Eye, BarChart2, Users, Target, Shield, Rocket, TrendingUp, Gem, Info 
} from 'lucide-react';

/* ─────────────────────────────── CONSTANTS ─────────────────────────────── */

interface ShapeVariation {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  vibe: string;
}

const SHAPES: ShapeVariation[] = [
  {
    id: "circles",
    name: "01. Classic Neon Circles",
    subtitle: "Venn Symmetrical Bloom",
    description: "The core, mathematical representation of overlapping market segments. Proportional perfect circles are balanced in an equilateral triangular configuration, communicating standard premium convergence.",
    vibe: "Cinematic, classic, balanced"
  },
  {
    id: "hexagons",
    name: "02. Cyber Hexagons",
    subtitle: "Modular Tech Lattice",
    description: "Hexagonal geometry represents structural modularity, blockchain lattices, and advanced tech systems. Symmetrical polygons overlap to portray a highly organized, grid-based market solution.",
    vibe: "Futuristic, sharp, high-tech"
  },
  {
    id: "diamonds",
    name: "03. Symmetrical Diamonds",
    subtitle: "Cryptographic Diamond Cut",
    description: "Squares rotated exactly 45 degrees with rounded corners. The diamond shape speaks to rare high-value assets, secure structures, and precise cryptographic alignment.",
    vibe: "Cyberpunk, angular, luxurious"
  },
  {
    id: "blobs",
    name: "04. Organic Fluid Blobs",
    subtitle: "Gooey Streaming Waves",
    description: "Wavy, organic blob structures with soft curves. Expresses the fluid nature of live media streaming, dynamic bidder interactions, and high-frequency human connections.",
    vibe: "Organic, modern, adaptive"
  },
  {
    id: "orbits",
    name: "05. Concentric Orbit Target",
    subtitle: "Nested Planetary System",
    description: "Nested planetary orbits sharing a unified center. Expresses market depth from broad scope down to target focus (TAM = outer track, SAM = mid track, SOM = inner core destination).",
    vibe: "Galactic, cosmic, targeting"
  },
  {
    id: "triangles",
    name: "06. Delta Triangles",
    subtitle: "Triangulated Market Force",
    description: "Rounded delta triangles overlapping at the vertices. Triangles represent architectural stability, robust growth, and mathematical structural integrity.",
    vibe: "Structured, balanced, active"
  },
  {
    id: "isometric",
    name: "07. Isometric Glass Plates",
    subtitle: "Stacked 3D Glassmorphism",
    description: "Floating semi-transparent glass slabs layered in 3D isometric perspective. Communicates stratified data layers, advanced spatial depth, and high-fidelity convergence.",
    vibe: "3D perspective, premium, clean"
  },
  {
    id: "octagons",
    name: "08. Symmetrical Octagons",
    subtitle: "Premium Decagonal Matrix",
    description: "Eight-sided symmetrical architectural nodes overlapping. Brings a premium diamond-cut luxury structure and architectural elegance to the numeric data fields.",
    vibe: "Architectural, solid, premium"
  },
  {
    id: "loops",
    name: "09. Infinity Capsule Loops",
    subtitle: "Continuous Flow Capsule",
    description: "Elongated pill shapes overlapping to represent a continuous infinite ribbon system. Illustrates high-frequency bidding, continuous streaming flow, and endless value generation.",
    vibe: "Smooth, continuous, infinite"
  },
  {
    id: "shields",
    name: "10. Cyberpunk Shield Nodes",
    subtitle: "Secure Market Moats",
    description: "Three structural shield nodes intersecting. Symbolizes encrypted database infrastructure, creator security compliance, and SpEyePhone's proprietary commercial moat.",
    vibe: "Secure, protective, defensive"
  }
];

/* ────────────────────────────── MAIN PAGE ────────────────────────────────── */

export default function VariationsPage() {
  const [selectedShape, setSelectedShape] = useState<string>("circles");
  const shapeInfo = SHAPES.find(s => s.id === selectedShape) || SHAPES[0];

  return (
    <div className="min-h-screen bg-[#05060d] text-white font-sans selection:bg-[#7a3cff] selection:text-white pb-20 relative overflow-hidden">
      {/* Background glow layers */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 pt-10 relative z-10">
        
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/5 pb-8 mb-10">
          <div className="flex flex-col gap-4 mb-4 md:mb-0">
            <Link 
              href="/invest" 
              className="inline-flex items-center gap-2 text-white/50 hover:text-white text-xs font-mono tracking-widest uppercase transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> BACK TO INVEST PAGE
            </Link>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              SHAPE CONCEPT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">VARIATIONS</span>
            </h1>
            <p className="text-white/50 text-sm max-w-xl">
              Exploring 10 alternative geometric aesthetics for the SpEyePhone 3-Set market diagram, showcasing core convergence, neon blooms, and transparency.
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-[#0a0d1a] border border-white/5 rounded-xl px-4 py-3 shrink-0">
            <span className="text-xs font-mono uppercase text-cyan-400 font-bold">Concept Stage:</span>
            <span className="text-xs text-white/70">Aesthetic Design Variations</span>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Concept Tab Selector */}
          <div className="lg:col-span-4 bg-[#0a0d1a]/80 backdrop-blur-md rounded-2xl border border-white/10 p-5 flex flex-col gap-2 max-h-[80vh] overflow-y-auto">
            <div className="text-[10px] font-mono font-bold tracking-widest text-white/40 uppercase px-2 mb-2">
              Select Shape Concept (10 Versions)
            </div>
            
            {SHAPES.map((shape) => {
              const isActive = selectedShape === shape.id;
              return (
                <button
                  key={shape.id}
                  onClick={() => setSelectedShape(shape.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-300 flex flex-col gap-1 ${
                    isActive 
                      ? "bg-[#141a35] border-purple-500/40 shadow-[0_0_15px_rgba(122,60,255,0.1)]" 
                      : "bg-[#0a0d1a]/40 border-transparent hover:bg-[#0a0d1a] hover:border-white/5"
                  }`}
                >
                  <span className={`text-xs font-mono uppercase tracking-wider font-bold ${isActive ? "text-cyan-400" : "text-white/60"}`}>
                    {shape.name}
                  </span>
                  <span className="text-[10.5px] text-white/40 leading-tight">
                    {shape.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Showcase Viewport */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Viewport Card */}
            <div className="relative w-full rounded-2xl border border-white/10 bg-[#04050a] p-8 md:p-12 overflow-hidden flex items-center justify-center min-h-[580px] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              {/* Earth Nebula Ambient Layer */}
              <div 
                className="absolute inset-0 z-0 bg-cover bg-center opacity-10 mix-blend-screen pointer-events-none" 
                style={{ backgroundImage: "url('/earth_nebula_bg.png')" }}
              />
              
              {/* Symmetrical 3-6-3 Layout Container */}
              <div className="relative z-10 w-full max-w-[960px] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Left Column (3-span): TAM/SAM/SOM badge cards */}
                <div className="md:col-span-3 flex flex-col gap-2 order-2 md:order-1 border-t md:border-t-0 border-white/10 pt-6 md:pt-0">
                  {/* TAM Item */}
                  <div className="flex items-center gap-4 py-4 border-b border-white/10 group transition-all duration-300">
                    <div className="w-14 h-14 rounded-full border-2 border-[#2c7bff] bg-[#2c7bff]/5 flex items-center justify-center text-[#4ad6ff] shadow-[0_0_15px_rgba(44,123,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                      <BarChart2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#4ad6ff] tracking-tight mb-1 font-sans">TAM: $75B</div>
                      <div className="text-[11px] text-white/70 leading-normal font-sans">
                        Monetized Live<br />Streaming Market
                      </div>
                    </div>
                  </div>

                  {/* SAM Item */}
                  <div className="flex items-center gap-4 py-4 border-b border-white/10 group transition-all duration-300">
                    <div className="w-14 h-14 rounded-full border-2 border-[#7a3cff] bg-[#7a3cff]/5 flex items-center justify-center text-[#7a3cff] shadow-[0_0_15px_rgba(122,60,255,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#7a3cff] tracking-tight mb-1 font-sans">SAM: $45B</div>
                      <div className="text-[11px] text-white/70 leading-normal font-sans">
                        Interactive<br />Streaming Segment
                      </div>
                    </div>
                  </div>

                  {/* SOM Item */}
                  <div className="flex items-center gap-4 py-4 border-b border-white/10 group transition-all duration-300">
                    <div className="w-14 h-14 rounded-full border-2 border-[#ff3ea5] bg-[#ff3ea5]/5 flex items-center justify-center text-[#ff3ea5] shadow-[0_0_15px_rgba(255,62,165,0.2)] group-hover:scale-105 transition-all duration-300 shrink-0">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#ff3ea5] tracking-tight mb-1 font-sans">SOM: $15B</div>
                      <div className="text-[11px] text-white/70 leading-normal font-sans">
                        Controlled Streaming<br />Niche
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Column (6-span): Perfect Center Symmetrical Geometry Workspace */}
                <div className="md:col-span-6 flex justify-center order-1 md:order-2 my-6 md:my-0">
                  <div className="relative w-full max-w-[480px] aspect-ratio-square flex items-center justify-center">
                    
                    {/* SVG RENDERER FOR THE 10 SHAPES */}
                    <svg className="w-full h-full drop-shadow-[0_0_15px_rgba(122,60,255,0.08)]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                      
                      {/* Definitions for Glow filters and Gradients */}
                      <defs>
                        {/* Glow Filter */}
                        <filter id="glow-heavy" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="6" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                        <filter id="glow-medium" x="-15%" y="-15%" width="130%" height="130%">
                          <feGaussianBlur stdDeviation="4" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>

                        {/* G gradients */}
                        <linearGradient id="cyan-glow" x1="0" y1="0" x2="1" y2="1">
                          <stop stopColor="#4ad6ff" stopOpacity="0.4" />
                          <stop offset="1" stopColor="#2c7bff" stopOpacity="0.1" />
                        </linearGradient>
                        <linearGradient id="purple-glow" x1="0" y1="0" x2="1" y2="1">
                          <stop stopColor="#7a3cff" stopOpacity="0.4" />
                          <stop offset="1" stopColor="#d63cff" stopOpacity="0.1" />
                        </linearGradient>
                        <linearGradient id="pink-glow" x1="0" y1="0" x2="1" y2="1">
                          <stop stopColor="#ff3ea5" stopOpacity="0.4" />
                          <stop offset="1" stopColor="#d63cff" stopOpacity="0.1" />
                        </linearGradient>

                        {/* Seamless linear gradients of circle colors with deep blending shadows */}
                        <linearGradient id="tam-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4ad6ff" />
                          <stop offset="35%" stopColor="#2c7bff" />
                          <stop offset="70%" stopColor="#050b1e" />
                          <stop offset="100%" stopColor="#4ad6ff" />
                        </linearGradient>

                        <linearGradient id="sam-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#b87cff" />
                          <stop offset="35%" stopColor="#7a3cff" />
                          <stop offset="70%" stopColor="#100520" />
                          <stop offset="100%" stopColor="#b87cff" />
                        </linearGradient>

                        <linearGradient id="som-spin-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ff7dbb" />
                          <stop offset="35%" stopColor="#ff3ea5" />
                          <stop offset="70%" stopColor="#200314" />
                          <stop offset="100%" stopColor="#ff7dbb" />
                        </linearGradient>
                      </defs>

                      {/* 01. CIRCLES VARIATION */}
                      {selectedShape === "circles" && (
                        <g transform="translate(200, 200) scale(1.2) translate(-200, -200)">
                          {/* Circle TAM (Top) - Rotates Clockwise */}
                          <circle cx="200" cy="140" r="105" stroke="url(#tam-spin-grad)" strokeWidth="2.5" fill="none" filter="url(#glow-medium)" className="animate-spin-tam" />
                          {/* Circle SAM (Bottom Left) - Rotates Clockwise */}
                          <circle cx="145" cy="245" r="105" stroke="url(#sam-spin-grad)" strokeWidth="2.5" fill="none" filter="url(#glow-medium)" className="animate-spin-sam" />
                          {/* Circle SOM (Bottom Right) - Rotates Counter-Clockwise */}
                          <circle cx="255" cy="245" r="105" stroke="url(#som-spin-grad)" strokeWidth="2.5" fill="none" filter="url(#glow-medium)" className="animate-spin-som" />

                          {/* Central Ring Outline */}
                          <circle cx="200" cy="210" r="62" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="1.6" fill="#04050a" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 02. CYBER HEXAGONS VARIATION */}
                      {selectedShape === "hexagons" && (
                        <g>
                          {/* Hex TAM (Top) */}
                          <polygon points="200,35 291,87 291,193 200,245 109,193 109,87" stroke="#2c7bff" strokeWidth="2.5" fill="url(#cyan-glow)" filter="url(#glow-medium)" />
                          {/* Hex SAM (Bottom Left) */}
                          <polygon points="145,140 236,192 236,298 145,350 54,298 54,192" stroke="#7a3cff" strokeWidth="2.5" fill="url(#purple-glow)" filter="url(#glow-medium)" />
                          {/* Hex SOM (Bottom Right) */}
                          <polygon points="255,140 346,192 346,298 255,350 164,298 164,192" stroke="#ff3ea5" strokeWidth="2.5" fill="url(#pink-glow)" filter="url(#glow-medium)" />
                          {/* Central Hex Outline */}
                          <polygon points="200,165 242,190 242,238 200,263 158,238 158,190" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="2" fill="rgba(4, 5, 10, 0.45)" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 03. TECH DIAMONDS VARIATION */}
                      {selectedShape === "diamonds" && (
                        <g>
                          {/* Diamond TAM (Top) */}
                          <rect x="135" y="75" width="130" height="130" rx="16" transform="rotate(45 200 140)" stroke="#2c7bff" strokeWidth="2.5" fill="url(#cyan-glow)" filter="url(#glow-medium)" />
                          {/* Diamond SAM (Bottom Left) */}
                          <rect x="80" y="180" width="130" height="130" rx="16" transform="rotate(45 145 245)" stroke="#7a3cff" strokeWidth="2.5" fill="url(#purple-glow)" filter="url(#glow-medium)" />
                          {/* Diamond SOM (Bottom Right) */}
                          <rect x="190" y="180" width="130" height="130" rx="16" transform="rotate(45 255 245)" stroke="#ff3ea5" strokeWidth="2.5" fill="url(#pink-glow)" filter="url(#glow-medium)" />
                          {/* Central Diamond Outline */}
                          <rect x="155" y="165" width="90" height="90" rx="12" transform="rotate(45 200 210)" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="2" fill="rgba(4, 5, 10, 0.45)" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 04. ORGANIC BLOBS VARIATION */}
                      {selectedShape === "blobs" && (
                        <g>
                          {/* Blob TAM (Top) */}
                          <path d="M 200,45 C 275,45 305,95 305,150 C 305,205 245,235 200,235 C 155,235 95,205 95,150 C 95,95 125,45 200,45 Z" stroke="#2c7bff" strokeWidth="2.5" fill="url(#cyan-glow)" filter="url(#glow-medium)" />
                          {/* Blob SAM (Bottom Left) */}
                          <path d="M 145,150 C 220,150 250,200 250,255 C 250,310 190,340 145,340 C 100,340 40,310 40,255 C 40,200 70,150 145,150 Z" stroke="#7a3cff" strokeWidth="2.5" fill="url(#purple-glow)" filter="url(#glow-medium)" />
                          {/* Blob SOM (Bottom Right) */}
                          <path d="M 255,150 C 330,150 360,200 360,255 C 360,310 300,340 255,340 C 210,340 150,310 150,255 C 150,200 180,150 255,150 Z" stroke="#ff3ea5" strokeWidth="2.5" fill="url(#pink-glow)" filter="url(#glow-medium)" />
                          {/* Central Wave Circle */}
                          <circle cx="200" cy="210" r="58" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="2" fill="rgba(4, 5, 10, 0.45)" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 05. ORBIT TARGET VARIATION */}
                      {selectedShape === "orbits" && (
                        <g>
                          {/* Outer Orbit (TAM) */}
                          <circle cx="200" cy="210" r="150" stroke="#2c7bff" strokeWidth="1.5" strokeDasharray="6,6" fill="none" />
                          <circle cx="200" cy="60" r="6" fill="#4ad6ff" filter="url(#glow-heavy)" />
                          
                          {/* Middle Orbit (SAM) */}
                          <circle cx="200" cy="210" r="105" stroke="#7a3cff" strokeWidth="1.5" fill="none" />
                          <circle cx="105" cy="255" r="5" fill="#7a3cff" filter="url(#glow-medium)" />
                          
                          {/* Inner Orbit (SOM) */}
                          <circle cx="200" cy="210" r="68" stroke="#ff3ea5" strokeWidth="1.5" fill="none" />
                          <circle cx="255" cy="170" r="4" fill="#ff3ea5" filter="url(#glow-medium)" />

                          {/* Center Target Outline */}
                          <circle cx="200" cy="210" r="42" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="rgba(4, 5, 10, 0.6)" />
                          <circle cx="200" cy="210" r="48" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="1.5" fill="none" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 06. DELTA TRIANGLES VARIATION */}
                      {selectedShape === "triangles" && (
                        <g>
                          {/* Triangle TAM (Top) */}
                          <polygon points="200,45 295,200 105,200" stroke="#2c7bff" strokeWidth="2.5" strokeLinejoin="round" fill="url(#cyan-glow)" filter="url(#glow-medium)" />
                          {/* Triangle SAM (Bottom Left) */}
                          <polygon points="145,150 240,305 50,305" stroke="#7a3cff" strokeWidth="2.5" strokeLinejoin="round" fill="url(#purple-glow)" filter="url(#glow-medium)" />
                          {/* Triangle SOM (Bottom Right) */}
                          <polygon points="255,150 350,305 160,305" stroke="#ff3ea5" strokeWidth="2.5" strokeLinejoin="round" fill="url(#pink-glow)" filter="url(#glow-medium)" />
                          {/* Central Rounded Triangle Outline */}
                          <polygon points="200,165 235,225 165,225" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="2" strokeLinejoin="round" fill="rgba(4, 5, 10, 0.45)" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 07. ISOMETRIC GLASS PLATES VARIATION */}
                      {selectedShape === "isometric" && (
                        <g>
                          {/* Slabs rendered as glowing polygons stacked vertically */}
                          {/* TAM Slab (Top Stack) */}
                          <polygon points="200,50 290,90 200,130 110,90" stroke="#2c7bff" strokeWidth="2" fill="url(#cyan-glow)" />
                          <line x1="200" y1="130" x2="200" y2="350" stroke="rgba(44,123,255,0.2)" strokeDasharray="4,4" />

                          {/* SAM Slab (Bottom-Left Stack) */}
                          <polygon points="135,160 225,200 135,240 45,200" stroke="#7a3cff" strokeWidth="2" fill="url(#purple-glow)" />
                          
                          {/* SOM Slab (Bottom-Right Stack) */}
                          <polygon points="265,160 355,200 265,240 175,200" stroke="#ff3ea5" strokeWidth="2" fill="url(#pink-glow)" />

                          {/* Light Projection Rays converging in Center */}
                          <line x1="200" y1="90" x2="200" y2="200" stroke="#4ad6ff" strokeWidth="1" strokeDasharray="3,3" />
                          <line x1="135" y1="200" x2="200" y2="200" stroke="#7a3cff" strokeWidth="1" strokeDasharray="3,3" />
                          <line x1="265" y1="200" x2="200" y2="200" stroke="#ff3ea5" strokeWidth="1" strokeDasharray="3,3" />

                          {/* Central Ring */}
                          <ellipse cx="200" cy="200" rx="55" ry="25" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="rgba(4, 5, 10, 0.6)" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 08. DECO OCTAGONS VARIATION */}
                      {selectedShape === "octagons" && (
                        <g>
                          {/* Octagon TAM (Top) */}
                          <polygon points="170,40 230,40 280,90 280,150 230,200 170,200 120,150 120,90" stroke="#2c7bff" strokeWidth="2.5" fill="url(#cyan-glow)" filter="url(#glow-medium)" />
                          {/* Octagon SAM (Bottom Left) */}
                          <polygon points="115,145 175,145 225,195 225,255 175,305 115,305 65,255 65,195" stroke="#7a3cff" strokeWidth="2.5" fill="url(#purple-glow)" filter="url(#glow-medium)" />
                          {/* Octagon SOM (Bottom Right) */}
                          <polygon points="225,145 285,145 335,195 335,255 285,305 225,305 175,255 175,195" stroke="#ff3ea5" strokeWidth="2.5" fill="url(#pink-glow)" filter="url(#glow-medium)" />
                          {/* Central Octagon Outline */}
                          <polygon points="180,180 220,180 250,210 250,250 220,280 180,280 150,250 150,210" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="2" fill="rgba(4, 5, 10, 0.45)" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 09. INFINITY CAPSULE LOOPS VARIATION */}
                      {selectedShape === "loops" && (
                        <g>
                          {/* Capsules rendered as thick rounded lines/capsules */}
                          {/* Capsule TAM */}
                          <rect x="155" y="55" width="90" height="170" rx="45" stroke="#2c7bff" strokeWidth="2.5" fill="url(#cyan-glow)" filter="url(#glow-medium)" />
                          {/* Capsule SAM */}
                          <rect x="65" y="160" width="160" height="90" rx="45" transform="rotate(-30 145 205)" stroke="#7a3cff" strokeWidth="2.5" fill="url(#purple-glow)" filter="url(#glow-medium)" />
                          {/* Capsule SOM */}
                          <rect x="175" y="160" width="160" height="90" rx="45" transform="rotate(30 255 205)" stroke="#ff3ea5" strokeWidth="2.5" fill="url(#pink-glow)" filter="url(#glow-medium)" />
                          
                          {/* Central Intersection capsule ring */}
                          <circle cx="200" cy="210" r="54" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="2" fill="rgba(4, 5, 10, 0.45)" filter="url(#glow-medium)" />
                        </g>
                      )}

                      {/* 10. CYBERPUNK SHIELD NODES VARIATION */}
                      {selectedShape === "shields" && (
                        <g>
                          {/* Shield TAM (Top) */}
                          <path d="M 200,45 C 260,45 290,95 280,165 L 200,225 L 120,165 C 110,95 140,45 200,45 Z" stroke="#2c7bff" strokeWidth="2.5" fill="url(#cyan-glow)" filter="url(#glow-medium)" />
                          {/* Shield SAM (Bottom Left) */}
                          <path d="M 145,150 C 205,150 235,200 225,270 L 145,330 L 65,270 C 55,200 85,150 145,150 Z" stroke="#7a3cff" strokeWidth="2.5" fill="url(#purple-glow)" filter="url(#glow-medium)" />
                          {/* Shield SOM (Bottom Right) */}
                          <path d="M 255,150 C 315,150 345,200 335,270 L 255,330 L 175,270 C 165,200 195,150 255,150 Z" stroke="#ff3ea5" strokeWidth="2.5" fill="url(#pink-glow)" filter="url(#glow-medium)" />
                          
                          {/* Central Shield Outline */}
                          <path d="M 200,165 C 230,165 240,195 235,225 L 200,255 L 165,225 C 160,195 170,165 200,165 Z" stroke="rgba(122, 60, 255, 0.6)" strokeWidth="2" fill="rgba(4, 5, 10, 0.45)" filter="url(#glow-medium)" />
                        </g>
                      )}

                    </svg>

                    {/* ABSOLUTE HTML OVERLAYS LAYERED SYMMETRICALLY (Scaled conditionally by exactly 20% from center) */}
                    <div className={`absolute inset-0 z-20 pointer-events-none origin-center transition-transform duration-500 ${selectedShape === "circles" ? "scale-[1.2]" : ""}`}>
                      
                      {/* TAM label (positioned strictly in the top segment) */}
                      <div className="absolute top-[16%] left-[50%] -translate-x-1/2 flex flex-col items-center text-center">
                        <span className="venn-text-title text-[#4ad6ff] uppercase tracking-wider mb-0.5">TAM</span>
                        <span className="venn-text-value leading-none mb-1.5 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">$75B</span>
                        <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase">
                          MONETIZED LIVE<br />STREAMING MARKET
                        </span>
                      </div>

                      {/* SAM label (positioned strictly in the bottom-left segment) */}
                      <div className="absolute bottom-[25%] left-[26.5%] -translate-x-1/2 flex flex-col items-center text-center">
                        <span className="venn-text-title text-[#7a3cff] uppercase tracking-wider mb-0.5">SAM</span>
                        <span className="venn-text-value leading-none mb-1.5 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">$45B</span>
                        <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase">
                          INTERACTIVE<br />STREAMING SEGMENT
                        </span>
                      </div>

                      {/* SOM label (positioned strictly in the bottom-right segment) */}
                      <div className="absolute bottom-[25%] left-[73.5%] -translate-x-1/2 flex flex-col items-center text-center">
                        <span className="venn-text-title text-[#ff3ea5] uppercase tracking-wider mb-0.5">SOM</span>
                        <span className="venn-text-value leading-none mb-1.5 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">$15B</span>
                        <span className="venn-text-desc text-white/60 tracking-wider w-[24cqw] block text-center uppercase">
                          CONTROLLED<br />STREAMING NICHE
                        </span>
                      </div>

                      {/* Unified Center Core Intersection Content */}
                      <div className="absolute top-[52.5%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center">
                        {/* Beautiful custom glowing SVG eye graphic */}
                        <svg className="w-14 h-9 text-cyan-400 drop-shadow-[0_0_12px_rgba(122,60,255,0.85)] mb-1.5 animate-pulse" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 30C30 10 70 10 90 30C70 50 30 50 10 30Z" stroke="url(#eye-lid-grad-var)" strokeWidth="3.5" strokeLinecap="round" />
                          <path d="M22 30C35 17 65 17 78 30" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                          <circle cx="50" cy="30" r="13" fill="url(#iris-grad-var)" stroke="#d63cff" strokeWidth="1.5" />
                          <circle cx="50" cy="30" r="5.5" fill="#000" />
                          <circle cx="47" cy="27" r="2.5" fill="#fff" />
                          
                          <defs>
                            <linearGradient id="eye-lid-grad-var" x1="0" y1="0" x2="1" y2="0">
                              <stop stopColor="#4ad6ff" />
                              <stop offset="0.5" stopColor="#7a3cff" />
                              <stop offset="1" stopColor="#ff3ea5" />
                            </linearGradient>
                            <radialGradient id="iris-grad-var" cx="50%" cy="50%" r="50%">
                              <stop stopColor="#ff3ea5" />
                              <stop offset="60%" stopColor="#7a3cff" />
                              <stop offset="100%" stopColor="#04050a" />
                            </radialGradient>
                          </defs>
                        </svg>
                        
                        <span className="venn-text-center-title italic tracking-tight leading-none mb-1">
                          <span className="text-[#4ad6ff]">Sp</span><span className="text-[#7a3cff]">Eye</span><span className="text-[#ff3ea5]">Phone</span>
                        </span>
                        <span className="venn-text-center-desc text-white/85 tracking-widest uppercase text-center mt-1.5 w-[16cqw] block">
                          REAL-TIME<br />INTERACTIVE<br />EXPERIENCES
                        </span>
                      </div>

                    </div>{/* end overlays */}
                  </div>
                </div>

                {/* Right Column (3-span): Concept Rationale Description */}
                <div className="md:col-span-3 order-3">
                  <div className="relative p-5 rounded-2xl border border-white/10 bg-[#0a0d1a]/80 backdrop-blur-md overflow-hidden min-h-[300px] flex flex-col justify-between shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]">
                    
                    <div>
                      <div className="flex items-center gap-1.5 mb-3">
                        <Info className="w-4 h-4 text-purple-400" />
                        <span className="text-[9px] font-mono uppercase text-purple-400 font-bold tracking-wider">Concept Metaphor</span>
                      </div>
                      
                      <h3 className="text-base font-display font-bold text-white mb-2 leading-tight">
                        {shapeInfo.subtitle}
                      </h3>
                      <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                        {shapeInfo.description}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-3 mt-4 flex items-center justify-between">
                      <span className="text-[8.5px] font-mono uppercase text-white/40">Visual Vibe:</span>
                      <span className="text-[9.5px] font-mono font-bold text-cyan-400">{shapeInfo.vibe}</span>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* Explanatory Bottom Card */}
            <div className="rounded-2xl border border-blue-500/15 bg-blue-500/[0.02] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 text-cyan-400">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white mb-1 uppercase tracking-wide">
                    The Logic of Convergence
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed max-w-2xl">
                    Whether rendered as organic waves, tech lattices, or nested stellar systems, the central logic remains unchanged: SpEyePhone captures the highest-value conversion of the three market spheres.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
