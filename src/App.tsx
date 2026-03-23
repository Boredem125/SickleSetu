/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

// --- Types ---
type PageId = 'home' | 'portals' | 'asha' | 'command' | 'cascade' | 'ai';

// --- Components ---

const DecorativeShapes = ({ page }: { page: PageId }) => {
  const shapes: Record<PageId, React.ReactNode> = {
    home: (
      <>
        <div className="fixed -top-20 -left-20 w-[180px] h-[180px] bg-amber border-3 border-ink rounded-full -z-10" />
        <div className="fixed -bottom-24 -right-24 w-[220px] h-[220px] bg-crimson border-3 border-ink rounded-full -z-10" />
        <div className="fixed top-20 right-20 w-[60px] h-[60px] bg-ink rotate-15 -z-10" />
        <div className="fixed bottom-20 left-20 w-[80px] h-[80px] bg-teal border-3 border-ink -z-10" />
      </>
    ),
    portals: (
      <>
        <div className="fixed -top-20 -right-20 w-[200px] h-[200px] bg-amber border-3 border-ink rounded-full -z-10" />
        <div className="fixed -bottom-10 -left-10 w-[160px] h-[120px] bg-crimson border-3 border-ink -z-10" />
        <div className="fixed top-1/2 right-10 w-[50px] h-[50px] bg-ink rotate-20 -z-10" />
      </>
    ),
    asha: (
      <>
        <div className="fixed -top-10 -right-10 w-[150px] h-[150px] bg-amber border-3 border-ink rounded-full -z-10" />
        <div className="fixed bottom-20 left-10 w-[40px] h-[40px] bg-ink -z-10" />
      </>
    ),
    command: (
      <>
        <div className="fixed -top-10 -right-10 w-[180px] h-[180px] bg-teal border-3 border-ink rounded-full -z-10" />
        <div className="fixed bottom-10 left-10 w-[40px] h-[40px] bg-amber border-3 border-ink rotate-45 -z-10" />
        <div className="fixed top-1/2 right-5 w-[60px] h-[60px] bg-amber border-3 border-ink -z-10" />
      </>
    ),
    cascade: (
      <>
        <div className="fixed -top-10 -right-10 w-[200px] h-[200px] bg-crimson border-3 border-ink rounded-full -z-10" />
        <div className="fixed bottom-10 left-10 w-[40px] h-[40px] bg-amber border-3 border-ink -z-10" />
        <div className="fixed bottom-20 right-10 w-[40px] h-[40px] bg-amber border-3 border-ink -z-10" />
      </>
    ),
    ai: (
      <>
        <div className="fixed -top-10 -right-10 w-[180px] h-[180px] bg-amber border-3 border-ink rounded-full -z-10" />
        <div className="fixed bottom-10 right-10 w-[60px] h-[60px] bg-teal border-3 border-ink -z-10" />
      </>
    ),
  };

  return shapes[page] || null;
};

const Navbar = ({ currentPage, setPage }: { currentPage: PageId; setPage: (p: PageId) => void }) => {
  const links: { id: PageId; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'portals', label: 'PORTALS' },
    { id: 'command', label: 'COMMAND' },
    { id: 'cascade', label: 'CASCADE' },
    { id: 'asha', label: 'REGISTRY' },
    { id: 'ai', label: 'AI ASSIST' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full h-[60px] bg-ink z-[1000] flex items-center px-10 justify-between">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage('home')}>
        <span className="text-2xl">🏰</span>
        <span className="font-display text-[22px] text-amber tracking-[3px]">SICKLE.SETU</span>
      </div>
      
      <div className="flex items-center gap-2">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => setPage(link.id)}
            className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
          >
            {link.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#00C851] rounded-full" />
            <span className="font-sans font-bold text-[11px] text-[#888888] tracking-[0.08em]">CORE ONLINE</span>
          </div>
          <span className="font-sans text-[10px] text-[#00C851]">84K NODES ACTIVE</span>
        </div>
      </div>
    </nav>
  );
};

// --- Page Components ---

const HomePage = ({ setPage }: { setPage: (p: PageId) => void }) => (
  <div className="pt-[60px]">
    {/* Hero Section */}
    <section className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-center px-10 relative overflow-hidden">
      <div className="inline-block bg-crimson text-white font-bold text-[11px] tracking-[0.1em] px-3.5 py-1.5 border-2 border-ink rounded-sm mb-6 uppercase">
        NATIONAL SICKLE CELL ELIMINATION MISSION 2047
      </div>
      <h1 className="text-[120px] text-ink line-height-09 text-center">
        ONE TEST.<br />
        <span className="text-crimson">ONE FAMILY.</span><br />
        ZERO SCD BIRTHS.
      </h1>
      <p className="font-sans text-lg text-[#555555] max-width-[560px] mt-6 text-center leading-relaxed">
        SickleSetu converts one positive sickle cell screening into a living AI-driven family risk cascade — reaching every at-risk relative through India's existing ASHA network.
      </p>
      <div className="flex gap-4 mt-10">
        <button 
          onClick={() => setPage('asha')}
          className="brutalist-button bg-amber text-ink px-8 py-4 text-xl"
        >
          ENTER ASHA PORTAL →
        </button>
        <button 
          onClick={() => setPage('command')}
          className="brutalist-button bg-ink text-white px-8 py-4 text-xl"
        >
          VIEW DISTRICT COMMAND →
        </button>
      </div>
    </section>

    {/* Stats Row */}
    <section className="bg-ink py-[60px] px-20 flex gap-5">
      {[
        { num: '38,752', label: 'CARRIERS IDENTIFIED (EASTERN MAHARASHTRA)' },
        { num: '16', label: 'TRIBAL DISTRICTS AFFECTED' },
        { num: '2,973', label: 'ACTIVE SCD PATIENTS TRACKED' },
        { num: '2047', label: 'NSCAEM ELIMINATION TARGET' },
      ].map((stat, i) => (
        <div key={i} className="flex-1 border-3 border-amber p-8">
          <div className="font-display text-[72px] text-amber leading-none">{stat.num}</div>
          <div className="font-sans font-bold text-[12px] text-[#888888] uppercase tracking-[0.1em] mt-2">{stat.label}</div>
        </div>
      ))}
    </section>

    {/* How It Works */}
    <section className="py-20 px-20 bg-bg">
      <h2 className="text-[56px] text-ink mb-12">HOW SICKLESETU WORKS</h2>
      <div className="flex gap-6">
        {[
          { 
            num: '01', 
            bg: 'bg-amber', 
            title: 'ASHA DETECTS A CARRIER', 
            desc: 'An ASHA worker or PHC staff scans a patient at a camp or health centre. One positive SCD result is recorded in SickleSetu via WhatsApp — no app install needed.' 
          },
          { 
            num: '02', 
            bg: 'bg-crimson', 
            title: 'AI MAPS THE FAMILY CASCADE', 
            desc: 'Claude AI instantly identifies all first-degree relatives at 25–50% genetic risk. A prioritised outreach task list is auto-generated and sent to the responsible ASHA.' 
          },
          { 
            num: '03', 
            bg: 'bg-teal', 
            title: 'FAMILY IS TRACED & COUNSELLED', 
            desc: "At-risk relatives are contacted, screened, and linked to the patient's FHIR-compliant ABHA record. Consent is managed digitally. Every action is audit-logged." 
          },
        ].map((step, i) => (
          <div key={i} className="brutalist-card p-8 flex-1 relative">
            <div className={`w-14 h-14 rounded-full ${step.bg} flex items-center justify-center border-3 border-ink absolute -top-7 left-8`}>
              <span className="font-display text-2xl text-white">{step.num}</span>
            </div>
            <h3 className="font-sans font-bold text-xl text-ink mt-5">{step.title}</h3>
            <p className="font-sans text-sm text-[#555555] mt-2 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Portal Entry Cards */}
    <section className="py-20 px-20 bg-bg">
      <h2 className="text-[56px] text-ink mb-12">CHOOSE YOUR ACCESS LEVEL</h2>
      <div className="flex gap-8">
        <div className="brutalist-card bg-amber p-12 flex-1 min-h-[320px] shadow-[8px_8px_0px_#0D0D0D] hover:shadow-[12px_12px_0px_#0D0D0D] hover:-translate-x-1 hover:-translate-y-1">
          <div className="w-20 h-20 bg-ink border-3 border-ink flex items-center justify-center">
            <span className="text-3xl text-amber">❤</span>
          </div>
          <h3 className="text-[40px] text-ink mt-6">ASHA FIELD WORKER</h3>
          <div className="font-sans font-bold text-[12px] text-ink uppercase tracking-[0.1em] mt-2">FRONTLINE HEALTH NETWORK</div>
          <div 
            onClick={() => setPage('asha')}
            className="font-sans font-bold text-sm text-ink uppercase mt-12 cursor-pointer"
          >
            ENTER SECTOR A →
          </div>
        </div>

        <div className="brutalist-card bg-crimson p-12 flex-1 min-h-[320px] shadow-[8px_8px_0px_#0D0D0D] hover:shadow-[12px_12px_0px_#0D0D0D] hover:-translate-x-1 hover:-translate-y-1">
          <div className="w-20 h-20 bg-ink border-3 border-ink flex items-center justify-center">
            <span className="text-3xl text-crimson">⬡</span>
          </div>
          <h3 className="text-[40px] text-white mt-6">DISTRICT HEALTH OFFICER</h3>
          <div className="font-sans font-bold text-[12px] text-white/70 uppercase tracking-[0.1em] mt-2">COMMAND CENTRE ACCESS</div>
          <div 
            onClick={() => setPage('command')}
            className="font-sans font-bold text-sm text-white uppercase mt-12 cursor-pointer"
          >
            ENTER SECTOR B →
          </div>
        </div>
      </div>
    </section>

    <footer className="bg-ink py-6 px-20 text-center">
      <p className="font-sans text-[11px] text-[#555555] tracking-[0.1em] uppercase">
        BUILT FOR MAHARASHTRA MEDICAL INNOVATION CHALLENGE 2026 · TRACK B — DIGITAL HEALTH, AI & AFFORDABLE MED TECH · PILOT: NANDURBAR DISTRICT
      </p>
    </footer>
  </div>
);

const PortalsPage = ({ setPage }: { setPage: (p: PageId) => void }) => (
  <div className="pt-[100px] px-20 flex flex-col items-center">
    <div className="text-center">
      <h1 className="text-[80px] text-ink leading-none">IDENTIFY YOUR</h1>
      <h1 className="text-[80px] leading-none mt-2">
        <span className="bg-ink text-white px-4 py-1">ACCESS LEVEL</span>
      </h1>
    </div>

    <div className="flex gap-8 mt-16 justify-center w-full max-w-5xl">
      <div className="brutalist-card bg-amber p-12 w-[380px] min-h-[380px] shadow-[10px_10px_0px_#0D0D0D] hover:shadow-[14px_14px_0px_#0D0D0D] hover:-translate-x-1 hover:-translate-y-1">
        <div className="w-20 h-20 bg-ink border-3 border-ink flex items-center justify-center">
          <span className="text-4xl text-amber">⊕</span>
        </div>
        <h3 className="text-[48px] text-ink leading-none mt-5">ASHA FIELD<br />WORKER</h3>
        <div className="font-sans font-bold text-[11px] text-ink uppercase tracking-[0.1em] mt-3">FRONTLINE OUTREACH TERMINAL</div>
        <ul className="font-sans text-[13px] text-ink mt-5 space-y-2">
          <li>→ View today's outreach tasks</li>
          <li>→ Log new family screenings</li>
          <li>→ Update visit status</li>
        </ul>
        <button 
          onClick={() => setPage('asha')}
          className="brutalist-button bg-ink text-amber w-full py-3.5 text-[22px] mt-8"
        >
          ENTER SECTOR A →
        </button>
      </div>

      <div className="brutalist-card bg-crimson p-12 w-[380px] min-h-[380px] shadow-[10px_10px_0px_#0D0D0D] hover:shadow-[14px_14px_0px_#0D0D0D] hover:-translate-x-1 hover:-translate-y-1">
        <div className="w-20 h-20 bg-ink border-3 border-ink flex items-center justify-center">
          <span className="text-4xl text-crimson">🛡</span>
        </div>
        <h3 className="text-[48px] text-white leading-none mt-5">DISTRICT HEALTH<br />OFFICER</h3>
        <div className="font-sans font-bold text-[11px] text-white/70 uppercase tracking-[0.1em] mt-3">COMMAND CENTRE — AUTHORIZED ONLY</div>
        <ul className="font-sans text-[13px] text-white mt-5 space-y-2">
          <li>→ District coverage dashboard</li>
          <li>→ Carrier-couple alert feed</li>
          <li>→ PHC performance analytics</li>
        </ul>
        <button 
          onClick={() => setPage('command')}
          className="brutalist-button bg-white text-crimson w-full py-3.5 text-[22px] mt-8"
        >
          ENTER SECTOR B →
        </button>
      </div>
    </div>

    <div className="mt-10 text-center">
      <p className="font-sans text-[11px] text-[#888888] tracking-[0.08em] uppercase">
        IDENTITY VERIFICATION REQUIRED · PROTOCOL 4.0.2 ACTIVE
      </p>
    </div>

    <div className="fixed bottom-8 right-8 brutalist-card bg-white p-4 px-6 shadow-[4px_4px_0px_#0D0D0D]">
      <div className="flex items-center gap-2">
        <div className="w-2.5 h-2.5 bg-[#00C851] rounded-full" />
        <span className="font-sans font-bold text-[11px] text-ink uppercase">NODAL CONNECTION STABLE</span>
      </div>
      <div className="w-[200px] h-1.5 bg-[#E0DDD8] mt-2 border border-ink">
        <div className="w-[90%] h-full bg-amber border-r border-ink" />
      </div>
      <div className="font-sans text-[10px] text-[#888888] mt-1.5 uppercase tracking-wider">GATEWAY ACTIVE</div>
    </div>
  </div>
);

const AshaDashboard = ({ setPage }: { setPage: (p: PageId) => void }) => (
  <div className="pt-[60px]">
    <header className="bg-bg px-20 py-10 flex justify-between items-start">
      <div>
        <div className="inline-block bg-[#00C851] text-white font-bold text-[11px] tracking-[0.08em] px-3 py-1 border-2 border-ink uppercase">
          SYSTEM_STABLE
        </div>
        <h1 className="text-[72px] text-ink line-height-09 mt-2">
          ASHA FIELD<br />DASHBOARD
        </h1>
        <p className="font-sans text-[13px] text-[#888888] tracking-[0.05em] mt-3 uppercase">
          COORDINATES: NANDURBAR DISTRICT, MAHARASHTRA
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <div className="text-[24px] text-ink font-display">PHASE 02</div>
        <div className="text-[11px] text-[#888888] font-sans uppercase">FAMILY CASCADE ACTIVE</div>
      </div>
    </header>

    <main className="px-20 pb-20 flex gap-8">
      {/* Left Column */}
      <div className="flex-[2] grid grid-cols-2 gap-6">
        {[
          { id: '01', label: 'GATEWAY_01', bg: 'bg-amber', title: '7 VISITS TODAY', sub: 'OUTREACH TASKS PENDING', icon: '👪' },
          { id: '02', label: 'GATEWAY_02', bg: 'bg-crimson', title: '3 ALERTS ACTIVE', sub: 'CARRIER COUPLE DETECTED', icon: '⚠', textWhite: true },
          { id: '03', label: 'GATEWAY_03', bg: 'bg-teal', title: 'SCAN READY', sub: 'WHATSAPP INTERFACE LIVE', icon: '⊕' },
          { id: '04', label: 'GATEWAY_04', bg: 'bg-purple-500', title: '12 CONSENTS', sub: 'ABHA LINKED · AUDITED', icon: '🛡', textWhite: true },
        ].map((card, i) => (
          <div key={i} className="brutalist-card p-6 px-7 cursor-pointer">
            <div className="flex justify-between items-center">
              <div className={`px-2.5 py-1 border-2 border-ink font-bold text-[11px] tracking-[0.08em] uppercase ${card.bg} ${card.textWhite ? 'text-white' : 'text-ink'}`}>
                {card.label}
              </div>
              <div className="font-sans text-[11px] text-[#888888]">{card.id}</div>
            </div>
            <div className="h-[120px] mt-4 flex items-center justify-center">
              <div className={`w-20 h-20 rounded-full border-3 border-ink flex items-center justify-center text-3xl ${card.bg}`}>
                {card.icon}
              </div>
            </div>
            <h3 className="text-[28px] text-ink mt-4">{card.title}</h3>
            <div className="font-sans text-[12px] text-[#888888] uppercase tracking-[0.08em] mt-1">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Right Column */}
      <div className="flex-1">
        <div className="bg-ink border-3 border-ink shadow-[5px_5px_0px_#F5A623] p-6 px-5 h-full flex flex-col">
          <h3 className="font-sans font-bold text-[13px] text-amber tracking-[0.1em] uppercase mb-4">LIVE_FEED</h3>
          <div className="terminal-line text-[12px] leading-relaxed space-y-1 flex-1">
            <div className="text-[#00FF41]">{">"} SICKLE_SETU VER 2.0.4-BETA</div>
            <div className="text-[#00FF41]">{">"} DISTRICT: NANDURBAR · PHC_07</div>
            <div className="text-[#00FF41]">{">"} SYNCING FAMILY NODES [██████████] 100%</div>
            <div className="text-amber">{">"} NEW CARRIER DETECTED · ID: SC_0847</div>
            <div className="text-amber">{">"} CASCADING TO 4 FAMILY MEMBERS...</div>
            <div className="text-[#00FF41]">{">"} AUTH_KEY: ●●●●●●●●●●●●●●</div>
            <div className="text-[#00FF41]">{">"} WHATSAPP UPLINK: ACTIVE</div>
            <div className="text-[#FF4444]">{">"} WARNING: VISIT OVERDUE · NODE_03</div>
            <div className="text-[#00FF41]">{">"} ABHA_LINK: CONFIRMED · 3 RECORDS</div>
            <div className="text-[#00FF41]">{">"} CONSENT: OBTAINED · AUDITED</div>
          </div>
          <button className="brutalist-button bg-crimson text-white py-3.5 text-[22px] mt-5 w-full border-crimson">
            OVERRIDE_SYSTEM
          </button>
        </div>
      </div>
    </main>

    <section className="px-20 pb-20">
      <h2 className="text-[40px] text-ink mb-6">TODAY'S OUTREACH TASKS</h2>
      <div className="space-y-4">
        {[
          { p: 'H', pCol: 'bg-crimson text-white', name: 'PATIL FAMILY — 4 AT-RISK MEMBERS', sub: 'Index case SC_0847 · First-degree relatives · Visit overdue by 2 days', loc: 'TALODA BLOCK', status: 'URGENT', sCol: 'bg-crimson text-white' },
          { p: 'M', pCol: 'bg-amber text-ink', name: 'CHAVAN HOUSEHOLD — CARRIER COUPLE', sub: 'Husband: SC trait detected · Wife: unscreened · Pre-marital counselling', loc: 'PHC_07', status: 'PENDING', sCol: 'bg-amber text-ink' },
          { p: 'M', pCol: 'bg-amber text-ink', name: 'BHIL COMMUNITY CAMP — 18 MEMBERS', sub: 'Group screening session · HPLC kits ready · ASHA Savita confirmed', loc: 'NANDURBAR HQ', status: 'SCHEDULED', sCol: 'bg-teal text-ink' },
          { p: 'L', pCol: 'bg-teal text-ink', name: 'GOMAJI FOLLOW-UP — HYDROXYUREA', sub: 'Monthly adherence check · ABHA linked · Previous visit: 2 weeks ago', loc: 'DHADGAON PHC', status: 'ROUTINE', sCol: 'bg-[#E0DDD8] text-ink' },
        ].map((task, i) => (
          <div 
            key={i} 
            className="brutalist-card p-5 px-6 flex items-center gap-5 cursor-pointer"
            onClick={() => setPage('cascade')}
          >
            <div className={`w-12 h-12 border-2 border-ink flex items-center justify-center font-display text-2xl ${task.pCol}`}>
              {task.p}
            </div>
            <div className="flex-1">
              <h4 className="font-sans font-bold text-[16px] text-ink">{task.name}</h4>
              <p className="font-sans text-[13px] text-[#888888]">{task.sub}</p>
            </div>
            <div className="bg-amber border-2 border-ink px-2.5 py-1 font-bold text-[11px] text-ink uppercase">
              {task.loc}
            </div>
            <div className={`px-2.5 py-1 font-bold text-[11px] uppercase border-2 border-ink ${task.sCol}`}>
              {task.status}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const CommandPage = () => (
  <div className="pt-[60px]">
    <header className="bg-bg px-20 py-10 flex justify-between items-start">
      <div>
        <div className="inline-block bg-[#00C851] text-white font-bold text-[11px] tracking-[0.08em] px-3 py-1 border-2 border-ink uppercase">
          SYSTEM_STABLE
        </div>
        <h1 className="text-[72px] text-ink line-height-09 mt-2">
          COMMAND<br />CENTRAL
        </h1>
        <p className="font-sans text-[13px] text-[#888888] tracking-[0.05em] mt-3 uppercase">
          COORDINATES: 21.3667° N, 74.2433° E · NANDURBAR DISTRICT, MAHARASHTRA
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <div className="text-[24px] text-ink font-display">PHASE 04</div>
        <div className="text-[11px] text-[#888888] font-sans uppercase">GLOBAL OVERWATCH ENABLED</div>
      </div>
    </header>

    <main className="px-20 pb-20">
      {/* KPI Row */}
      <div className="flex gap-5 mb-8">
        {[
          { label: 'FAMILIES ENROLLED', num: '2,847', col: 'text-amber', sub: 'this month' },
          { label: 'CARRIERS DETECTED', num: '143', col: 'text-crimson', sub: 'active monitoring' },
          { label: 'ASHA TASKS COMPLETED', num: '94%', col: 'text-teal', sub: 'completion rate' },
          { label: 'SCD BIRTHS PREVENTED', num: '7', col: 'text-[#1A7A4A]', sub: 'est. this quarter' },
        ].map((kpi, i) => (
          <div key={i} className="brutalist-card p-7 flex-1">
            <div className="font-sans font-bold text-[11px] text-[#888888] uppercase tracking-[0.1em]">{kpi.label}</div>
            <div className={`text-[64px] leading-none mt-2 ${kpi.col}`}>{kpi.num}</div>
            <div className="font-sans text-[12px] text-[#888888] mt-1">{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-8">
        {/* Map Panel */}
        <div className="flex-[3] brutalist-card p-6">
          <h3 className="font-sans font-bold text-[16px] text-ink">DISTRICT SCREENING COVERAGE</h3>
          <p className="font-sans text-[12px] text-[#888888] mt-1">NANDURBAR DISTRICT — 6 BLOCKS</p>
          
          <div className="mt-8 flex justify-center">
            <svg width="500" height="380" viewBox="0 0 500 380">
              {/* Hexagon Map */}
              {/* Nandurbar */}
              <polygon points="250,140 300,170 300,230 250,260 200,230 200,170" fill="#F5A623" stroke="#0D0D0D" strokeWidth="3" />
              <text x="250" y="195" textAnchor="middle" className="font-display text-[14px] fill-ink">NANDURBAR</text>
              <text x="250" y="215" textAnchor="middle" className="font-sans font-bold text-[12px] fill-ink">87%</text>
              
              {/* Shahada */}
              <polygon points="350,140 400,170 400,230 350,260 300,230 300,170" fill="#F5A623" stroke="#0D0D0D" strokeWidth="3" />
              <text x="350" y="195" textAnchor="middle" className="font-display text-[14px] fill-ink">SHAHADA</text>
              <text x="350" y="215" textAnchor="middle" className="font-sans font-bold text-[12px] fill-ink">79%</text>

              {/* Navapur */}
              <polygon points="350,260 400,290 400,350 350,380 300,350 300,290" fill="#FEF3E0" stroke="#0D0D0D" strokeWidth="3" />
              <text x="350" y="315" textAnchor="middle" className="font-display text-[14px] fill-ink">NAVAPUR</text>
              <text x="350" y="335" textAnchor="middle" className="font-sans font-bold text-[12px] fill-ink">61%</text>

              {/* Taloda */}
              <polygon points="150,140 200,170 200,230 150,260 100,230 100,170" fill="#C0152A" stroke="#0D0D0D" strokeWidth="3" />
              <text x="150" y="195" textAnchor="middle" className="font-display text-[14px] fill-white">TALODA</text>
              <text x="150" y="215" textAnchor="middle" className="font-sans font-bold text-[12px] fill-white">43%</text>
              <circle cx="185" cy="245" r="5" fill="#C0152A" stroke="#0D0D0D" strokeWidth="1" />

              {/* Akkalkuwa */}
              <polygon points="150,20 200,50 200,110 150,140 100,110 100,50" fill="#FEF3E0" stroke="#0D0D0D" strokeWidth="3" />
              <text x="150" y="75" textAnchor="middle" className="font-display text-[14px] fill-ink">AKKALKUWA</text>
              <text x="150" y="95" textAnchor="middle" className="font-sans font-bold text-[12px] fill-ink">68%</text>

              {/* Dhadgaon */}
              <polygon points="250,260 300,290 300,350 250,380 200,350 200,290" fill="#C0152A" stroke="#0D0D0D" strokeWidth="3" />
              <text x="250" y="315" textAnchor="middle" className="font-display text-[14px] fill-white">DHADGAON</text>
              <text x="250" y="335" textAnchor="middle" className="font-sans font-bold text-[12px] fill-white">38%</text>
              <circle cx="285" cy="365" r="5" fill="#C0152A" stroke="#0D0D0D" strokeWidth="1" />
            </svg>
          </div>

          <div className="flex gap-5 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 bg-amber border-2 border-ink" />
              <span className="font-sans text-[12px] uppercase">HIGH COVERAGE (75-100%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 bg-pale-amber border-2 border-ink" />
              <span className="font-sans text-[12px] uppercase">MODERATE (55-74%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 bg-crimson border-2 border-ink" />
              <span className="font-sans text-[12px] uppercase">CRITICAL {"(<55%)"}</span>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-ink border-3 border-ink shadow-[5px_5px_0px_#F5A623] p-5">
            <h3 className="font-sans font-bold text-[13px] text-amber tracking-[0.1em] uppercase mb-4">CORE_DYNAMICS</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-sans text-[11px] text-white uppercase">NEURAL PROCESSING</span>
                  <span className="font-sans font-bold text-[12px] text-crimson">94%</span>
                </div>
                <div className="w-full h-2 bg-[#333333] border border-[#555555]">
                  <div className="w-[94%] h-full bg-crimson" />
                </div>
                <div className="text-crimson font-sans font-bold text-[10px] mt-1">CRITICAL</div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-sans text-[11px] text-white uppercase">QUANTUM STORAGE</span>
                  <span className="font-sans font-bold text-[12px] text-teal">22%</span>
                </div>
                <div className="w-full h-2 bg-[#333333] border border-[#555555]">
                  <div className="w-[22%] h-full bg-teal" />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-sans text-[11px] text-white uppercase">GRID STABILITY</span>
                  <span className="font-sans font-bold text-[12px] text-amber">OPTIMAL</span>
                </div>
                <div className="w-full h-2 bg-[#333333] border border-[#555555]">
                  <div className="w-[95%] h-full bg-amber" />
                </div>
              </div>
            </div>
          </div>

          <div className="brutalist-card p-4">
            <h3 className="font-sans font-bold text-[13px] text-crimson uppercase mb-3">CARRIER COUPLE ALERTS</h3>
            <div className="space-y-3">
              {[
                { names: 'PATIL × SAWANT', loc: 'TALODA', risk: 'HIGH RISK' },
                { names: 'GAVIT × VASAVE', loc: 'DHADGAON', risk: 'HIGH RISK' },
                { names: 'CHAVAN × BHIL', loc: 'PHC_07', risk: 'MEDIUM' },
              ].map((alert, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${alert.risk === 'MEDIUM' ? 'bg-amber' : 'bg-crimson'}`} />
                  <span className="font-sans font-bold text-[14px] text-ink flex-1">{alert.names}</span>
                  <div className="bg-amber border-2 border-ink px-2 py-0.5 text-[10px] font-bold">{alert.loc}</div>
                  <div className={`px-2 py-0.5 text-[10px] font-bold border-2 border-ink ${alert.risk === 'MEDIUM' ? 'bg-amber' : 'bg-crimson text-white'}`}>{alert.risk}</div>
                </div>
              ))}
            </div>
            <button className="brutalist-button bg-crimson text-white w-full py-3 text-[20px] mt-4 border-crimson">
              OVERRIDE_SYSTEM
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
);

const CascadePage = () => (
  <div className="pt-[60px]">
    <header className="bg-bg px-20 py-10 flex justify-between items-start">
      <div>
        <div className="inline-block bg-crimson text-white font-bold text-[11px] tracking-[0.08em] px-3 py-1 border-2 border-ink uppercase">
          CASCADE_ACTIVE
        </div>
        <h1 className="text-[72px] text-ink line-height-09 mt-2">
          FAMILY RISK<br />CASCADE
        </h1>
        <p className="font-sans text-[13px] text-[#888888] tracking-[0.05em] mt-3 uppercase">
          AI-POWERED GENETIC RISK PROPAGATION ENGINE · INDEX CASE: SC_0847
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <div className="text-[24px] text-ink font-display">PATIL FAMILY</div>
        <div className="text-[11px] text-[#888888] font-sans uppercase">TALODA BLOCK</div>
      </div>
    </header>

    <div className="bg-ink py-6 px-20 flex gap-10">
      <div className="flex-1 border-r border-[#333] pr-10">
        <div className="font-sans text-[11px] text-[#888888] uppercase tracking-[0.1em]">INDEX CASE</div>
        <div className="font-sans font-bold text-[14px] text-white mt-1">PATIL, RAMESH · 28YRS · CARRIER (AS)</div>
      </div>
      <div className="flex-1 border-r border-[#333] pr-10">
        <div className="font-sans text-[11px] text-[#888888] uppercase tracking-[0.1em]">RISK LEVEL</div>
        <div className="font-sans font-bold text-[14px] text-crimson mt-1">4 FIRST-DEGREE RELATIVES AT 50% RISK</div>
      </div>
      <div className="flex-1">
        <div className="font-sans text-[11px] text-[#888888] uppercase tracking-[0.1em]">CASCADE STATUS</div>
        <div className="font-sans font-bold text-[14px] text-teal mt-1">3 OF 4 RELATIVES CONTACTED · 1 OVERDUE</div>
      </div>
    </div>

    <main className="px-20 py-12">
      <div className="w-full h-[520px] relative">
        <svg width="1000" height="520" viewBox="0 0 1000 520" className="mx-auto">
          {/* Connector Lines */}
          <line x1="500" y1="104" x2="500" y2="160" stroke="#0D0D0D" strokeWidth="2.5" />
          <line x1="180" y1="160" x2="820" y2="160" stroke="#0D0D0D" strokeWidth="2.5" />
          <line x1="180" y1="160" x2="180" y2="176" stroke="#0D0D0D" strokeWidth="2.5" />
          <line x1="380" y1="160" x2="380" y2="176" stroke="#0D0D0D" strokeWidth="2.5" />
          <line x1="620" y1="160" x2="620" y2="176" stroke="#0D0D0D" strokeWidth="2.5" />
          <line x1="820" y1="160" x2="820" y2="176" stroke="#0D0D0D" strokeWidth="2.5" />
          
          <line x1="620" y1="264" x2="620" y2="340" stroke="#0D0D0D" strokeWidth="2.5" strokeDasharray="6,4" />
          <line x1="820" y1="264" x2="820" y2="340" stroke="#0D0D0D" strokeWidth="2.5" />
          
          {/* Risk Line */}
          <path d="M 620 220 Q 660 265 700 310" stroke="#C0152A" strokeWidth="2" strokeDasharray="6,4" fill="none" />

          {/* Nodes */}
          {/* Index Case */}
          <g transform="translate(500, 60)">
            <circle r="44" fill="#C0152A" stroke="#0D0D0D" strokeWidth="3" />
            <text textAnchor="middle" dy="10" className="font-display text-[28px] fill-white">R</text>
            <text y="60" textAnchor="middle" className="font-display text-[14px] fill-ink">RAMESH PATIL</text>
            <text y="75" textAnchor="middle" className="font-sans text-[11px] fill-[#888888]">28 yrs</text>
            <rect x="-35" y="82" width="70" height="18" fill="#C0152A" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="0" y="94" textAnchor="middle" className="font-sans font-bold text-[10px] fill-white uppercase">INDEX CASE</text>
          </g>

          {/* Mother */}
          <g transform="translate(180, 220)">
            <circle r="44" fill="#F5A623" stroke="#0D0D0D" strokeWidth="3" />
            <text textAnchor="middle" dy="10" className="font-display text-[28px] fill-ink">S</text>
            <text y="60" textAnchor="middle" className="font-display text-[14px] fill-ink">SAVITRI PATIL</text>
            <text y="75" textAnchor="middle" className="font-sans text-[11px] fill-[#888888]">52 yrs</text>
            <rect x="-40" y="82" width="80" height="18" fill="#F5A623" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="0" y="94" textAnchor="middle" className="font-sans font-bold text-[10px] fill-ink uppercase">CARRIER (AS)</text>
            <circle cx="32" cy="-32" r="10" fill="#00C851" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="32" y="-28" textAnchor="middle" className="fill-white text-[10px]">✓</text>
          </g>

          {/* Father */}
          <g transform="translate(380, 220)">
            <circle r="44" fill="#E0DDD8" stroke="#0D0D0D" strokeWidth="3" />
            <text textAnchor="middle" dy="10" className="font-display text-[28px] fill-ink">M</text>
            <text y="60" textAnchor="middle" className="font-display text-[14px] fill-ink">MANOJ PATIL</text>
            <text y="75" textAnchor="middle" className="font-sans text-[11px] fill-[#888888]">55 yrs</text>
            <rect x="-40" y="82" width="80" height="18" fill="#E0DDD8" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="0" y="94" textAnchor="middle" className="font-sans font-bold text-[10px] fill-ink uppercase">UNSCREENED</text>
            <circle cx="32" cy="-32" r="10" fill="#C0152A" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="32" y="-28" textAnchor="middle" className="fill-white text-[10px]">!</text>
          </g>

          {/* Sister */}
          <g transform="translate(620, 220)">
            <circle r="44" fill="#F5A623" stroke="#0D0D0D" strokeWidth="3" />
            <text textAnchor="middle" dy="10" className="font-display text-[28px] fill-ink">P</text>
            <text y="60" textAnchor="middle" className="font-display text-[14px] fill-ink">PRIYA PATIL</text>
            <text y="75" textAnchor="middle" className="font-sans text-[11px] fill-[#888888]">24 yrs</text>
            <rect x="-40" y="82" width="80" height="18" fill="#F5A623" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="0" y="94" textAnchor="middle" className="font-sans font-bold text-[10px] fill-ink uppercase">CARRIER (AS)</text>
          </g>

          {/* Brother */}
          <g transform="translate(820, 220)">
            <circle r="44" fill="#FDECEA" stroke="#0D0D0D" strokeWidth="3" />
            <text textAnchor="middle" dy="10" className="font-display text-[28px] fill-ink">V</text>
            <text y="60" textAnchor="middle" className="font-display text-[14px] fill-ink">VIKRAM PATIL</text>
            <text y="75" textAnchor="middle" className="font-sans text-[11px] fill-[#888888]">31 yrs</text>
            <rect x="-40" y="82" width="80" height="18" fill="#FDECEA" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="0" y="94" textAnchor="middle" className="font-sans font-bold text-[10px] fill-ink uppercase">AT RISK 50%</text>
          </g>

          {/* Unborn Child */}
          <g transform="translate(540, 400)">
            <circle r="44" fill="#E0DDD8" stroke="#0D0D0D" strokeWidth="3" />
            <text textAnchor="middle" dy="10" className="font-display text-[28px] fill-ink">?</text>
            <text y="60" textAnchor="middle" className="font-display text-[14px] fill-ink">UNBORN CHILD</text>
            <text y="75" textAnchor="middle" className="font-sans text-[11px] fill-[#888888]">EDD: Aug 2026</text>
            <rect x="-45" y="82" width="90" height="18" fill="#E0DDD8" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="0" y="94" textAnchor="middle" className="font-sans font-bold text-[10px] fill-ink uppercase">PRE-NATAL RISK</text>
          </g>

          {/* Partner */}
          <g transform="translate(700, 310)">
            <circle r="44" fill="#FDECEA" stroke="#0D0D0D" strokeWidth="3" />
            <text textAnchor="middle" dy="10" className="font-display text-[28px] fill-ink">A</text>
            <text y="60" textAnchor="middle" className="font-display text-[14px] fill-ink">ARVIND (PARTNER)</text>
            <text y="75" textAnchor="middle" className="font-sans text-[11px] fill-[#888888]">26 yrs</text>
            <rect x="-40" y="82" width="80" height="18" fill="#FDECEA" stroke="#0D0D0D" strokeWidth="1.5" />
            <text x="0" y="94" textAnchor="middle" className="font-sans font-bold text-[10px] fill-ink uppercase">UNSCREENED</text>
          </g>

          <rect x="630" y="270" width="100" height="20" fill="#C0152A" stroke="#0D0D0D" strokeWidth="1.5" />
          <text x="680" y="284" textAnchor="middle" className="font-sans font-bold text-[10px] fill-white uppercase">⚠ CARRIER COUPLE</text>
        </svg>
      </div>

      <div className="flex gap-6 mt-12">
        <div className="brutalist-card p-6 flex-1">
          <h3 className="font-sans font-bold text-[16px] text-ink">SCHEDULE OUTREACH</h3>
          <p className="font-sans text-[13px] text-[#888888] mt-1">Father Manoj — Overdue by 3 days</p>
          <button className="brutalist-button bg-amber text-ink px-5 py-2.5 text-[16px] mt-5">
            ASSIGN TO ASHA →
          </button>
        </div>
        <div className="brutalist-card p-6 flex-1">
          <h3 className="font-sans font-bold text-[16px] text-ink">PRE-NATAL COUNSELLING</h3>
          <p className="font-sans text-[13px] text-[#888888] mt-1">Priya + Arvind — 25% SCD risk per pregnancy</p>
          <button className="brutalist-button bg-crimson text-white px-5 py-2.5 text-[16px] mt-5 border-crimson">
            REQUEST SPECIALIST →
          </button>
        </div>
        <div className="brutalist-card p-6 flex-1">
          <h3 className="font-sans font-bold text-[16px] text-ink">ABHA RECORD LINKAGE</h3>
          <p className="font-sans text-[13px] text-[#888888] mt-1">3 of 5 family members linked to ABHA ID</p>
          <button className="brutalist-button bg-teal text-ink px-5 py-2.5 text-[16px] mt-5 border-teal">
            COMPLETE REGISTRY →
          </button>
        </div>
      </div>
    </main>
  </div>
);

const AiAssistantPage = () => (
  <div className="pt-[60px]">
    <header className="bg-bg px-20 py-10 flex justify-between items-start">
      <div>
        <div className="inline-block bg-teal text-ink font-bold text-[11px] tracking-[0.08em] px-3 py-1 border-2 border-ink uppercase">
          AI_ONLINE
        </div>
        <h1 className="text-[72px] text-ink line-height-09 mt-2">
          SICKLE.AI<br />ASSISTANT
        </h1>
        <p className="font-sans text-[13px] text-[#888888] tracking-[0.05em] mt-3 uppercase">
          POWERED BY CLAUDE AI · MARATHI + ENGLISH · VOICE ENABLED
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <div className="bg-crimson text-white px-3 py-1 border-2 border-ink font-sans font-bold text-[11px] uppercase tracking-wider animate-thinking">
          NEURAL NET ACTIVE
        </div>
      </div>
    </header>

    <div className="flex gap-6 px-20 mb-10">
      <div className="brutalist-card bg-amber p-6 flex-1 shadow-[4px_4px_0px_#0D0D0D]">
        <h4 className="font-sans font-bold text-[14px] text-ink uppercase">FAMILY RISK ANALYSIS</h4>
        <p className="font-sans text-[12px] text-ink/70 mt-1">Ask about any patient's family risk cascade and ASHA action plan</p>
      </div>
      <div className="brutalist-card bg-crimson p-6 flex-1 shadow-[4px_4px_0px_#0D0D0D]">
        <h4 className="font-sans font-bold text-[14px] text-white uppercase">DISTRICT INTELLIGENCE</h4>
        <p className="font-sans text-[12px] text-white/70 mt-1">Query screening coverage, overdue visits, and carrier-couple alerts</p>
      </div>
      <div className="brutalist-card bg-teal p-6 flex-1 shadow-[4px_4px_0px_#0D0D0D]">
        <h4 className="font-sans font-bold text-[14px] text-ink uppercase">CONSENT & COMPLIANCE</h4>
        <p className="font-sans text-[12px] text-ink/70 mt-1">Check ABHA linkage status, audit logs, and FHIR data queries</p>
      </div>
    </div>

    <main className="px-20 pb-20 flex gap-8">
      {/* Chat Window */}
      <div className="flex-[2] brutalist-card overflow-hidden flex flex-col">
        <div className="bg-ink p-4 px-6 flex items-center gap-3">
          <div className="w-9 h-9 bg-amber border-2 border-ink flex items-center justify-center font-display text-lg">SC</div>
          <span className="font-sans font-bold text-[14px] text-white">SICKLE.AI ASSISTANT</span>
          <div className="ml-auto flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00C851] rounded-full" />
              <span className="font-sans font-bold text-[11px] text-[#00C851] uppercase">ACTIVE</span>
            </div>
            <div className="flex gap-1">
              <div className="bg-amber border border-ink px-2 py-0.5 text-[10px] font-bold">EN</div>
              <div className="border border-[#555555] text-[#888888] px-2 py-0.5 text-[10px] font-bold">मराठी</div>
            </div>
          </div>
        </div>

        <div className="p-6 min-h-[360px] max-h-[400px] overflow-y-auto flex flex-col gap-4 bg-white">
          <div className="self-end max-w-[70%] bg-ink text-white p-4 rounded-xl rounded-br-none">
            <p className="font-sans text-sm">Show me the cascade status for family SC_0847</p>
            <div className="font-sans text-[10px] text-[#888888] mt-1 text-right">10:24 AM</div>
          </div>

          <div className="self-start max-w-[80%] bg-amber border-2 border-ink p-4 rounded-xl rounded-bl-none">
            <p className="font-sans text-sm whitespace-pre-line">
              📊 Family SC_0847 — Patil Family, Taloda Block{"\n\n"}
              Index case Ramesh Patil (28, AS carrier) has 4 first-degree relatives:{"\n"}
              • Savitri Patil (mother) — Screened, AS carrier ✓{"\n"}
              • Manoj Patil (father) — OVERDUE ⚠ 3 days{"\n"}
              • Priya Patil (sister) — Screened, AS carrier ✓{"\n"}
              • Vikram Patil (brother) — Pending{"\n\n"}
              ⚠️ Carrier couple alert: Priya + partner Arvind — pre-marital counselling recommended urgently.
            </p>
            <div className="font-sans text-[10px] text-ink/50 mt-1">10:24 AM</div>
          </div>

          <div className="self-end max-w-[70%] bg-ink text-white p-4 rounded-xl rounded-br-none">
            <p className="font-sans text-sm">Assign Manoj Patil visit to ASHA Savita in Taloda</p>
          </div>

          <div className="self-start max-w-[80%] bg-teal border-2 border-ink p-4 rounded-xl rounded-bl-none">
            <p className="font-sans text-sm whitespace-pre-line">
              ✓ Task assigned to ASHA Savita (ID: A_0023, Taloda Block){"\n\n"}
              Visit details:{"\n"}
              • Patient: Manoj Patil, 55 yrs{"\n"}
              • Priority: HIGH — carrier status unknown{"\n"}
              • Suggested date: Today by 5:00 PM{"\n"}
              • WhatsApp notification: Sent ✓{"\n"}
              • ABHA pre-linked for record update
            </p>
          </div>
        </div>

        <div className="border-t-3 border-ink p-4 px-5 flex gap-3 items-center bg-bg">
          <input 
            type="text" 
            placeholder="Ask about any family, patient, or district..."
            className="flex-1 border-2 border-ink p-3 px-4 font-sans text-sm outline-none bg-bg"
          />
          <div className="flex flex-col items-center">
            <button className="w-12 h-12 bg-crimson border-3 border-ink shadow-[3px_3px_0px_#0D0D0D] brutalist-button flex items-center justify-center">
              <div className="w-4 h-6 bg-white rounded-full relative">
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-3 border-b-2 border-white rounded-b-full" />
              </div>
            </button>
            <span className="font-sans text-[9px] text-[#888888] mt-1">मराठी</span>
          </div>
          <button className="w-12 h-12 bg-amber border-3 border-ink shadow-[3px_3px_0px_#0D0D0D] brutalist-button flex items-center justify-center text-2xl">
            →
          </button>
        </div>
      </div>

      {/* Quick Queries */}
      <div className="flex-1 brutalist-card p-6">
        <h3 className="font-sans font-bold text-[14px] text-ink mb-5">QUICK QUERIES</h3>
        <div className="space-y-2.5">
          {[
            "Show all carrier-couple alerts in Nandurbar",
            "Which PHC has lowest coverage?",
            "Families with overdue ASHA visits",
            "Patient SC_0847 ABHA consent status",
            "sickle cell crisis risk — Vikram Patil",
            "Generate district report — this week",
          ].map((q, i) => (
            <button key={i} className="w-full p-3 px-4 border-2 border-ink bg-bg text-left font-sans text-[13px] transition-all hover:bg-amber hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#0D0D0D]">
              {q}
            </button>
          ))}
        </div>
        <div className="bg-pale-teal border-2 border-teal p-4 mt-8">
          <p className="font-sans text-[12px] text-ink leading-relaxed">
            🔒 All queries are consent-gated. Patient data is only accessed after ABHA consent verification and is logged in the audit trail.
          </p>
        </div>
      </div>
    </main>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      <DecorativeShapes page={currentPage} />
      
      <main>
        {currentPage === 'home' && <HomePage setPage={setCurrentPage} />}
        {currentPage === 'portals' && <PortalsPage setPage={setCurrentPage} />}
        {currentPage === 'asha' && <AshaDashboard setPage={setCurrentPage} />}
        {currentPage === 'command' && <CommandPage />}
        {currentPage === 'cascade' && <CascadePage />}
        {currentPage === 'ai' && <AiAssistantPage />}
      </main>
    </div>
  );
}
