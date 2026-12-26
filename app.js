/* ============================================================================
   Vivek Gaikwad — Spiral Journal Portfolio
   6-page ruled notebook with bookmark tabs, articulated flexible paper-bend
   page-turn physics, and exact original resume PDF download.
   All content sourced strictly from Vivek_MBD_Resume.pdf.
   ========================================================================== */

const RESUME = {
  name: 'Vivek Gaikwad',
  headline: 'Model-Based Design Engineer',
  certification: 'MathWorks Certified Simulink Associate',
  location: 'Pune, India',
  email: 'vivekgaikwad4012@gmail.com',
  phone: '+91 8767261966',
  linkedinUrl: 'https://www.linkedin.com/in/vivek-gaikwad-9a4633212/',
  pdfUrl: 'Vivek_MBD_Resume.pdf',

  snapshot: {
    experience: '3 years of experience',
    breakdown: '2.5 years full-time + 6-month traineeship',
    company: 'KPIT Technologies, Pune, Maharashtra, India'
  },

  roleProgression: [
    { role: 'Engineer', period: 'Dec 2025 – Present', dot: '#e11d48' },
    { role: 'Associate Engineer', period: 'Oct 2025 – Dec 2025', dot: '#f59e0b' },
    { role: 'Trainee', period: 'July 2024 – Oct 2025', dot: '#0d9488' }
  ],

  summary:
    'MathWorks Certified Model-Based Design Engineer with 3 years of experience (2.5 years full-time + 6-month traineeship) in automotive software development. Specialized in Simulink/Stateflow modeling, AUTOSAR SWC design, and software quality assurance using SLDV and Polyspace. Proven track record of resolving complex software defects and driving requirement improvements.',

  skills: [
    {
      id: 'skill-core',
      title: 'Core Skills',
      accent: '#e11d48',
      tint: 'tint-rose',
      items: [
        'Model-Based Design',
        'Root Cause Analysis & Defect Resolution',
        'MIL and SIL Testing',
        'AUTOSAR SWC Development'
      ]
    },
    {
      id: 'skill-tools',
      title: 'Dev Tools',
      accent: '#0d9488',
      tint: 'tint-teal',
      items: [
        'MATLAB',
        'Simulink',
        'Stateflow',
        'Simulink Test Manager',
        'Simulink Design Verifier (SLDV)',
        'Embedded Coder',
        'Polyspace',
        'Model Advisor',
        'Reqtify'
      ]
    },
    {
      id: 'skill-standards',
      title: 'Standards & Processes',
      accent: '#d97706',
      tint: 'tint-amber',
      items: ['MAAB', 'MISRA', 'AUTOSAR', 'ISO 26262', 'ASPICE', 'Agile/Scrum']
    },
    {
      id: 'skill-languages',
      title: 'Languages',
      accent: '#2563eb',
      tint: 'tint-blue',
      items: ['Embedded C', 'C/C++', 'Python', 'MATLAB Scripting']
    },
    {
      id: 'skill-cicd',
      title: 'CI/CD & Version Control',
      accent: '#7c3aed',
      tint: 'tint-violet',
      items: ['Git', 'GitLab', 'GitLab CI/CD', 'Jira']
    },
    {
      id: 'skill-protocols',
      title: 'Communication Protocols',
      accent: '#059669',
      tint: 'tint-green',
      items: ['CAN', 'LIN', 'Automotive Ethernet (SOME/IP)']
    }
  ],

  company: {
    name: 'KPIT Technologies',
    location: 'Pune, Maharashtra, India',
    rolesLine: 'Roles: Engineer (Dec 2025 – Present) | Associate Engineer (Oct 2025 – Dec 2025) | Trainee (July 2024 – Oct 2025)'
  },

  experience: [
    {
      id: 'exp-chassis',
      title: 'MBD Test and Autocoding Engineer – Chassis',
      period: 'June 2026 – Present',
      badge: 'Chassis',
      accent: '#e11d48',
      badgeColor: '#be123c',
      preview: 'MIL migration for Active Suspension features, MATLAB scripting, and CI-related issue resolution.',
      bullets: [
        'Worked on MIL (Model-in-the-Loop) migration for Active Suspension features, transitioning legacy test environments to standardized MIL workflows.',
        'MATLAB scripting and CI-related issue resolution for software modules'
      ]
    },
    {
      id: 'exp-bcm',
      title: 'Developer – Model-Based Design – BCM Access Features',
      period: 'July 2024 – May 2026',
      badge: 'BCM Access Features',
      accent: '#0d9488',
      badgeColor: '#0f766e',
      preview: 'Simulink/Stateflow control logic, MAAB & SLDV, RCA across SIL/VECU/HIL/vehicle testing, Polyspace, POCs, Reqtify, and M-scripting.',
      bullets: [
        'Developed Simulink/Stateflow control logic models for BCM access features translating software requirements into functional designs while proactively identifying and reporting requirement anomalies.',
        'Achieved MAAB compliance across all deliverable models; eliminated dead-logic paths using SLDV and static code analysis tools.',
        'Performed root cause analysis (RCA) on both Simulink models and generated C code to identify and resolve software defects.',
        'Analyzed and fixed bugs reported from multiple testing phases including SIL, VECU, HIL, and vehicle testing, using phase-specific diagnostic data to trace root causes back to model-level issues.',
        'Analyzed and resolved Polyspace alerts across generated C code, contributing to higher software quality and robustness.',
        'Collaborated with system architects by proposing requirement updates when analysis revealed that reported bugs originated from requirement gaps rather than model defects.',
        'Worked on Proof of Concept (POC) to evaluate Simulink Test for automating test case management, execution, and reporting.',
        'Worked on POC for custom SIL testing workflows for AUTOSAR SWCs.',
        'Maintained requirements traceability between software requirements and Simulink model implementation using Reqtify.',
        'Developed MATLAB scripts (M-scripting) to automate repetitive workflows, improving development efficiency.'
      ]
    },
    {
      id: 'exp-trainee',
      title: 'Trainee (Traineeship)',
      period: 'Dec 2023 – July 2024',
      badge: 'Traineeship',
      accent: '#7c3aed',
      badgeColor: '#6d28d9',
      preview: 'Structured training on C programming, MATLAB, Simulink, Stateflow, and Model-Based Design (MBD).',
      bullets: [
        'Completed structured training on C programming, MATLAB, Simulink, Stateflow, and Model-Based Design (MBD).'
      ]
    }
  ],

  contributions: [
    {
      id: 'contrib-mbd',
      title: 'Model-Based Design & Code Quality Assurance',
      badge: '01',
      accent: '#0d9488',
      badgeColor: '#0f766e',
      preview: 'BCM access Simulink/Stateflow models, MAAB compliance, SLDV dead-logic elimination, and Polyspace resolution.',
      text: 'Developed Simulink/Stateflow control logic models for BCM access features, achieved MAAB compliance across deliverable models, eliminated dead-logic paths using SLDV, and resolved Polyspace alerts in generated C code.'
    },
    {
      id: 'contrib-rca',
      title: 'Root Cause Analysis & Multi-Phase Defect Resolution',
      badge: '02',
      accent: '#e11d48',
      badgeColor: '#be123c',
      preview: 'End-to-end RCA across SIL, VECU, HIL, and vehicle testing with system architect collaboration.',
      text: 'Performed end-to-end RCA across Simulink models and generated C code to resolve defects across SIL, VECU, HIL, and vehicle testing phases, collaborating with system architects to address requirement gaps.'
    },
    {
      id: 'contrib-poc',
      title: 'Verification POCs & Workflow Automation',
      badge: '03',
      accent: '#2563eb',
      badgeColor: '#1d4ed8',
      preview: 'Simulink Test automation, custom AUTOSAR SWC SIL workflows, Python and MATLAB M-scripting.',
      text: 'Evaluated Simulink Test automation and custom AUTOSAR SWC SIL testing workflows through Proof of Concept (POC) initiatives, and developed Python and MATLAB (M-scripting) scripts to automate repetitive workflows.'
    }
  ],

  education: {
    degree: 'B.Tech – Electronics and Telecommunication Engineering',
    school: 'Pimpri Chinchwad College Of Engineering, Pune, India',
    cgpa: 'CGPA: 8.1/10',
    year: '2024'
  },

  achievements: [
    {
      stamp: 'A+ Rating',
      stampClass: 'stamp-rose',
      cardClass: 'award-rose',
      title: 'Top Performer [A+ Rating] for FY-26',
      org: 'KPIT Technologies'
    },
    {
      stamp: 'June 2024',
      stampClass: 'stamp-amber',
      cardClass: 'award-amber',
      title: 'Outstanding Performance Certificate for exceptional evaluation performance',
      org: 'KPIT Technologies Traineeship (June 2024)'
    },
    {
      stamp: 'Certified',
      stampClass: 'stamp-teal',
      cardClass: 'award-teal',
      title: 'MathWorks Certified Simulink Associate',
      org: 'MathWorks',
      linkLabel: 'Credly Credential ↗',
      linkUrl: 'https://www.credly.com/badges/2763504b-806f-4be4-82d6-0fe40ac9343e'
    }
  ]
};

const TABS = [
  { id: 'summary',       num: '01', label: 'Summary',                  color: '#fcd34d' },
  { id: 'skills',        num: '02', label: 'Skills',                   color: '#93c5fd' },
  { id: 'experience',    num: '03', label: 'Experience',               color: '#fda4af' },
  { id: 'contributions', num: '04', label: 'Contributions',            color: '#5eead4' },
  { id: 'education',     num: '05', label: 'Education & Achievements', color: '#c4b5fd' }
];

const VALID_TAB_IDS = new Set(TABS.map(t => t.id));
const CURL_STRIPS = 16;
const CURL_DURATION_MS = 1220;

const state = {
  tab: readInitialTab(),
  expanded: new Set([
    ...RESUME.skills.map(s => s.id),
    'exp-chassis',
    'exp-bcm',
    'contrib-mbd',
    'contrib-rca',
    'contrib-poc'
  ]),
  desk: readInitialDesk(),
  rafId: null
};

function readInitialTab() {
  const hash = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
  if (hash === 'achievements') return 'education';
  return VALID_TAB_IDS.has(hash) ? hash : 'summary';
}

function readInitialDesk() {
  try {
    return localStorage.getItem('vg-notebook-desk') === 'slate' ? 'slate' : 'warm';
  } catch (_) {
    return 'warm';
  }
}

function getTabIndex(id) {
  return TABS.findIndex(t => t.id === id);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function plusSvg() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
}

function paperclipSvg() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f766e" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`;
}

/* ============================================================================
   HTML Builders
   ========================================================================== */

function buildFullMastheadHtml() {
  return `
    <div class="masthead-grid">
      <div>
        <div class="kicker-row">
          <span class="kicker-pill">${escapeHtml(RESUME.certification)}</span>
        </div>

        <h1 class="hero-name">
          <span class="hl hl-yellow">${escapeHtml(RESUME.name)}</span>
        </h1>

        <p class="hero-title">
          ${escapeHtml(RESUME.headline)} <span>| ${escapeHtml(RESUME.location)}</span>
        </p>

        <div class="contact-row">
          <button type="button" data-copy-email class="contact-chip contact-chip-dark">
            ✉ ${escapeHtml(RESUME.email)}
          </button>
          <a href="tel:${escapeHtml(RESUME.phone.replace(/\s+/g, ''))}" class="contact-chip">
            ☎ ${escapeHtml(RESUME.phone)}
          </a>
          <a href="${escapeHtml(RESUME.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="contact-chip contact-chip-sky">
            LinkedIn ↗
          </a>
          <a href="${escapeHtml(RESUME.pdfUrl)}" download="Vivek_MBD_Resume.pdf" class="contact-chip contact-chip-amber">
            ↓ Resume PDF
          </a>
        </div>
      </div>

      <aside class="sticky-stack" aria-label="Career summary notes">
        <div class="sticky-note sticky-yellow">
          <div class="washi-tape washi-pink" aria-hidden="true"></div>
          <div class="sticky-head">At a Glance</div>
          <p class="sticky-body">
            <strong>${escapeHtml(RESUME.snapshot.experience)}</strong><br />
            ${escapeHtml(RESUME.snapshot.breakdown)}<br />
            ${escapeHtml(RESUME.snapshot.company)}
          </p>
        </div>

        <div class="sticky-note sticky-teal">
          <div class="sticky-head">
            ${paperclipSvg()}
            <span>KPIT Roles</span>
          </div>
          <ul class="ladder-list">
            ${RESUME.roleProgression.map(item => `
              <li class="ladder-item">
                <span class="ladder-dot" style="background: ${item.dot};" aria-hidden="true"></span>
                <span>
                  <strong>${escapeHtml(item.role)}</strong>
                  <span class="ladder-period">${escapeHtml(item.period)}</span>
                </span>
              </li>
            `).join('')}
          </ul>
        </div>
      </aside>
    </div>
  `;
}

function buildCompactHeaderHtml() {
  return `
    <div class="running-head">
      <div class="running-id">
        <p class="running-name">${escapeHtml(RESUME.name)}</p>
        <span class="running-role">· ${escapeHtml(RESUME.headline)}</span>
      </div>
      <div class="running-links">
        <button type="button" data-copy-email class="contact-chip contact-chip-sm contact-chip-dark">
          ✉ Email
        </button>
        <a href="${escapeHtml(RESUME.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="contact-chip contact-chip-sm contact-chip-sky">
          LinkedIn ↗
        </a>
        <a href="${escapeHtml(RESUME.pdfUrl)}" download="Vivek_MBD_Resume.pdf" class="contact-chip contact-chip-sm contact-chip-amber">
          ↓ PDF
        </a>
      </div>
    </div>
  `;
}

function sectionHeader(num, title, hlClass, hint = '') {
  return `
    <div class="section-header">
      <div class="section-title-group">
        <span class="section-num">${num}</span>
        <h2 class="section-title"><span class="hl ${hlClass}">${escapeHtml(title)}</span></h2>
      </div>
      ${hint ? `<span class="section-hint">${escapeHtml(hint)}</span>` : ''}
    </div>
  `;
}

function buildSummarySectionHtml() {
  return `
    <section id="section-summary" class="nb-section">
      ${sectionHeader('01', 'Professional Summary', 'hl-yellow')}
      <div class="summary-card">
        <p class="summary-text">${escapeHtml(RESUME.summary)}</p>
      </div>
      <div class="index-prompt">
        <div class="index-prompt-label">Flip to a bookmark →</div>
        <div class="index-grid">
          ${TABS.slice(1).map(t => `
            <button type="button" class="index-chip" data-jump-tab="${t.id}" style="background-color: ${t.color};">
              <span>
                <span class="index-chip-num">PAGE ${t.num}</span>
                ${escapeHtml(t.label)}
              </span>
              <span aria-hidden="true">→</span>
            </button>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function buildSkillsSectionHtml() {
  return `
    <section id="section-skills" class="nb-section">
      ${sectionHeader('02', 'Technical Skills', 'hl-blue', 'Click any tile to fold / unfold')}
      <div class="skills-grid">
        ${RESUME.skills.map(skill => {
          const open = state.expanded.has(skill.id);
          return `
            <article class="nb-tile ${skill.tint}" data-tile-id="${skill.id}" data-open="${open}" style="--tile-accent: ${skill.accent};">
              <button type="button" class="tile-trigger" data-toggle-tile="${skill.id}" aria-expanded="${open}" aria-controls="panel-${skill.id}">
                <div class="tile-head">
                  <h3 class="tile-title">${escapeHtml(skill.title)}</h3>
                  <p class="tile-sub">${skill.items.length} listed</p>
                </div>
                <span class="tile-icon" aria-hidden="true">${plusSvg()}</span>
              </button>
              <div id="panel-${skill.id}" class="tile-body-wrap">
                <div class="tile-body-inner">
                  <div class="tile-body">
                    <div class="pill-list">
                      ${skill.items.map(item => `<span class="skill-pill">${escapeHtml(item)}</span>`).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function buildExperienceSectionHtml() {
  return `
    <section id="section-experience" class="nb-section">
      ${sectionHeader('03', 'Professional Experience', 'hl-pink', 'Click any tile to fold / unfold')}

      <div class="company-banner">
        <span class="company-name">${escapeHtml(RESUME.company.name)}</span>
        <span class="company-loc">${escapeHtml(RESUME.company.location)}</span>
        <span class="company-roles">${escapeHtml(RESUME.company.rolesLine)}</span>
      </div>

      <div class="tile-stack">
        ${RESUME.experience.map(role => {
          const open = state.expanded.has(role.id);
          return `
            <article class="nb-tile" data-tile-id="${role.id}" data-open="${open}" style="--tile-accent: ${role.accent};">
              <button type="button" class="tile-trigger" data-toggle-tile="${role.id}" aria-expanded="${open}" aria-controls="panel-${role.id}">
                <div class="tile-head">
                  <div class="tile-meta">
                    <span class="tile-badge" style="color: ${role.badgeColor};">${escapeHtml(role.badge)}</span>
                    <span class="tile-period">${escapeHtml(role.period)}</span>
                  </div>
                  <h3 class="tile-title">${escapeHtml(role.title)}</h3>
                  <p class="tile-preview">${escapeHtml(role.preview)}</p>
                </div>
                <span class="tile-icon" aria-hidden="true">${plusSvg()}</span>
              </button>
              <div id="panel-${role.id}" class="tile-body-wrap">
                <div class="tile-body-inner">
                  <div class="tile-body">
                    <ul class="tile-bullets">
                      ${role.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('')}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function buildContributionsSectionHtml() {
  return `
    <section id="section-contributions" class="nb-section">
      ${sectionHeader('04', 'Key Contributions', 'hl-teal', 'Click any tile to fold / unfold')}
      <div class="contrib-grid">
        ${RESUME.contributions.map(item => {
          const open = state.expanded.has(item.id);
          return `
            <article class="nb-tile" data-tile-id="${item.id}" data-open="${open}" style="--tile-accent: ${item.accent};">
              <button type="button" class="tile-trigger" data-toggle-tile="${item.id}" aria-expanded="${open}" aria-controls="panel-${item.id}">
                <div class="tile-head">
                  <div class="tile-meta">
                    <span class="tile-badge" style="color: ${item.badgeColor};">${escapeHtml(item.badge)}</span>
                  </div>
                  <h3 class="tile-title">${escapeHtml(item.title)}</h3>
                  <p class="tile-preview">${escapeHtml(item.preview)}</p>
                </div>
                <span class="tile-icon" aria-hidden="true">${plusSvg()}</span>
              </button>
              <div id="panel-${item.id}" class="tile-body-wrap">
                <div class="tile-body-inner">
                  <div class="tile-body">
                    <p class="tile-paragraph">${escapeHtml(item.text)}</p>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function buildEducationSectionHtml() {
  const ed = RESUME.education;
  return `
    <section id="section-education" class="nb-section">
      ${sectionHeader('05', 'Education', 'hl-violet')}
      <div class="edu-card">
        <h3 class="edu-degree">${escapeHtml(ed.degree)}</h3>
        <p class="edu-school">${escapeHtml(ed.school)}</p>
        <div class="edu-badges">
          <span class="edu-badge">${escapeHtml(ed.cgpa)}</span>
          <span class="edu-badge">${escapeHtml(ed.year)}</span>
        </div>
      </div>
    </section>
  `;
}

function buildAchievementsSectionHtml() {
  return `
    <section id="section-achievements" class="nb-section">
      ${sectionHeader('06', 'Achievements', 'hl-green')}
      <div class="awards-grid">
        ${RESUME.achievements.map(a => `
          <article class="award-card ${a.cardClass}">
            <span class="ink-stamp ${a.stampClass}">${escapeHtml(a.stamp)}</span>
            <h3 class="award-title">${escapeHtml(a.title)}</h3>
            <p class="award-org">${escapeHtml(a.org)}</p>
            ${a.linkUrl ? `
              <a href="${escapeHtml(a.linkUrl)}" target="_blank" rel="noopener noreferrer" class="award-link">
                ${escapeHtml(a.linkLabel)}
              </a>
            ` : ''}
          </article>
        `).join('')}
      </div>
    </section>
  `;
}

function buildEducationAndAchievementsHtml() {
  return buildEducationSectionHtml() + buildAchievementsSectionHtml();
}

const SECTION_RENDERERS = {
  summary: buildSummarySectionHtml,
  skills: buildSkillsSectionHtml,
  experience: buildExperienceSectionHtml,
  contributions: buildContributionsSectionHtml,
  education: buildEducationAndAchievementsHtml
};

/* ============================================================================
   Articulated Multi-Strip Flexible Paper-Bend Curl Engine
   ----------------------------------------------------------------------------
   A nested chain of 12 vertical paper strips acts like real flexible paper:
   the free right edge bends upward first while the left spine stays pinned to
   the spiral rings, then the cylindrical curl rolls across the page, showing
   its cream paper underside past -90°, and softly flattens out.
   ========================================================================== */

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// World angle (degrees) for normalized strip position u ∈ [0 (spine) .. 1 (free edge)]
// at normalized progress p ∈ [0 .. 1].
// Because the outer edge starts lifting at p=0.00 while the spine stays flat until p=0.40,
// the paper unmistakably bends upward before sweeping across the notebook.
function computeStripAngleDeg(u, p) {
  const start = (1 - u) * 0.40;
  const span = 0.56;
  const local = smoothstep(start, start + span, p);
  return -176 * local;
}

function buildCurledStripChain(sourceLeafSnapshot, pageWidth, pageHeight) {
  const stripWidth = pageWidth / CURL_STRIPS;
  const strips = [];
  let parentEl = null;

  for (let i = 0; i < CURL_STRIPS; i++) {
    const strip = document.createElement('div');
    strip.className = 'paper-strip';
    strip.style.width = `${stripWidth}px`;
    strip.style.left = i === 0 ? '0px' : `${stripWidth - 0.55}px`;

    // Front face (clipped horizontal slice of the ruled page)
    const front = document.createElement('div');
    front.className = 'strip-front';
    const offset = document.createElement('div');
    offset.className = 'strip-page-offset';
    offset.style.width = `${pageWidth}px`;
    offset.style.left = `${-i * stripWidth}px`;

    const sliceClone = sourceLeafSnapshot.cloneNode(true);
    offset.appendChild(sliceClone);
    front.appendChild(offset);

    const shadeFront = document.createElement('div');
    shadeFront.className = 'strip-shade-front';

    // Reverse face (authentic warm paper underside with faint line bleed)
    const back = document.createElement('div');
    back.className = 'strip-back';

    const shadeBack = document.createElement('div');
    shadeBack.className = 'strip-shade-back';

    strip.appendChild(front);
    strip.appendChild(back);
    strip.appendChild(shadeFront);
    strip.appendChild(shadeBack);

    if (parentEl) {
      parentEl.appendChild(strip);
    }
    parentEl = strip;
    strips.push({ el: strip, front, back, shadeFront, shadeBack });
  }

  return strips;
}

function frontShadeColor(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const sinA = Math.sin(rad);
  const highlight = Math.max(0, Math.exp(-Math.pow((angleDeg + 30) / 24, 2))) * 0.22;
  const dark = Math.max(0, (-sinA - 0.35) * 0.34);
  if (highlight >= dark) {
    return `rgba(255, 252, 240, ${highlight.toFixed(3)})`;
  }
  return `rgba(30, 24, 18, ${dark.toFixed(3)})`;
}

function backShadeColor(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const cosA = Math.cos(rad);
  const backShade = Math.max(0.03, (1 + cosA) * 0.26);
  return `rgba(38, 30, 22, ${backShade.toFixed(3)})`;
}

function applyCurlPose(strips, underShadow, p, leafOpacity = 1) {
  let prevWorldAngle = 0;
  let crestU = null;
  let bestCrestDist = Infinity;

  for (let i = 0; i < strips.length; i++) {
    const uLeft = i / strips.length;
    const uMid = (i + 0.5) / strips.length;
    const uRight = (i + 1) / strips.length;

    const angleLeft = computeStripAngleDeg(uLeft, p);
    const worldAngle = computeStripAngleDeg(uMid, p);
    const angleRight = computeStripAngleDeg(uRight, p);
    const localDelta = worldAngle - prevWorldAngle;
    prevWorldAngle = worldAngle;

    const { el, front, back, shadeFront, shadeBack } = strips[i];
    el.style.transform = `rotateY(${localDelta.toFixed(3)}deg)`;

    // Apply opacity ONLY on leaf faces so preserve-3d on .paper-strip never flattens
    const opStr = leafOpacity.toFixed(3);
    front.style.opacity = opStr;
    back.style.opacity = opStr;
    shadeFront.style.opacity = opStr;
    shadeBack.style.opacity = opStr;

    const dist = Math.abs(worldAngle + 72);
    if (dist < bestCrestDist) {
      bestCrestDist = dist;
      crestU = uMid;
    }

    // Continuous interpolated gradient eliminates visible seams between strips
    shadeFront.style.background = `linear-gradient(to right, ${frontShadeColor(angleLeft)}, ${frontShadeColor(angleRight)})`;
    shadeBack.style.background = `linear-gradient(to left, ${backShadeColor(angleLeft)}, ${backShadeColor(angleRight)})`;
  }

  // Traveling drop shadow projected onto the revealed page underneath
  const shadowStrength = smoothstep(0.04, 0.25, p) * (1 - smoothstep(0.76, 1.0, p));
  if (shadowStrength > 0.005 && crestU !== null) {
    // Convert curl crest slightly rightward to simulate overhead lamp casting shadow
    const shadowX = Math.max(0, Math.min(100, (crestU + 0.03) * 100));
    const widthPct = 24;
    const leftStop = Math.max(0, shadowX - widthPct);
    const rightStop = Math.min(100, shadowX + widthPct);
    underShadow.style.opacity = shadowStrength.toFixed(3);
    underShadow.style.background =
      `linear-gradient(to right, ` +
      `rgba(15, 23, 42, 0.14) 0%, ` +
      `rgba(15, 23, 42, 0.24) ${leftStop.toFixed(1)}%, ` +
      `rgba(15, 23, 42, 0.32) ${shadowX.toFixed(1)}%, ` +
      `rgba(15, 23, 42, 0.0) ${rightStop.toFixed(1)}%, ` +
      `rgba(15, 23, 42, 0.0) 100%)`;
  } else {
    underShadow.style.opacity = '0';
  }
}

function clearCurlAnimation() {
  if (state.rafId !== null) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
  const curlLayer = document.getElementById('curl-layer');
  const underShadow = document.getElementById('under-shadow');
  const activeLeaf = document.getElementById('active-leaf');
  curlLayer.innerHTML = '';
  curlLayer.style.height = '';
  curlLayer.style.opacity = '1';
  underShadow.style.opacity = '0';
  activeLeaf.style.visibility = '';
}

function createCleanLeafSnapshot(sourceLeaf) {
  const clone = sourceLeaf.cloneNode(true);
  clone.removeAttribute('id');
  clone.removeAttribute('role');
  clone.removeAttribute('aria-labelledby');
  clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  const shadow = clone.querySelector('.under-shadow');
  if (shadow) shadow.remove();
  return clone;
}

function populateActiveLeaf(tabId) {
  const header = document.getElementById('leaf-header');
  const body = document.getElementById('leaf-body');
  const leaf = document.getElementById('active-leaf');

  if (tabId === 'summary') {
    header.classList.remove('is-compact');
    header.innerHTML = buildFullMastheadHtml();
  } else {
    header.classList.add('is-compact');
    header.innerHTML = buildCompactHeaderHtml();
  }

  body.innerHTML = SECTION_RENDERERS[tabId]();
  leaf.setAttribute('aria-labelledby', `tab-desktop-${tabId}`);

  // Footer prev / next / indicator
  const idx = getTabIndex(tabId);
  const prevBtn = document.getElementById('btn-prev-page');
  const nextBtn = document.getElementById('btn-next-page');
  const indicator = document.getElementById('page-indicator');

  if (idx > 0) {
    prevBtn.disabled = false;
    prevBtn.textContent = `← ${TABS[idx - 1].label}`;
    prevBtn.dataset.targetTab = TABS[idx - 1].id;
  } else {
    prevBtn.disabled = true;
    prevBtn.textContent = '';
    delete prevBtn.dataset.targetTab;
  }

  if (idx < TABS.length - 1) {
    nextBtn.disabled = false;
    nextBtn.textContent = `${TABS[idx + 1].label} →`;
    nextBtn.dataset.targetTab = TABS[idx + 1].id;
  } else {
    nextBtn.disabled = true;
    nextBtn.textContent = '';
    delete nextBtn.dataset.targetTab;
  }

  indicator.textContent = `Page ${TABS[idx].num} of ${String(TABS.length).padStart(2, '0')} · ${TABS[idx].label}`;

  bindLeafInteractions();
  updateExpandButtonLabel();
}

function navigateToTab(nextTabId, { updateHash = true, animate = true } = {}) {
  if (!VALID_TAB_IDS.has(nextTabId) || nextTabId === state.tab) return;

  const prevIdx = getTabIndex(state.tab);
  const nextIdx = getTabIndex(nextTabId);
  const direction = nextIdx > prevIdx ? 'forward' : 'backward';

  state.tab = nextTabId;
  if (updateHash) {
    history.replaceState(null, '', '#' + nextTabId);
  }
  updateTabSelection();

  const activeLeaf = document.getElementById('active-leaf');
  const curlLayer = document.getElementById('curl-layer');
  const underShadow = document.getElementById('under-shadow');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  clearCurlAnimation();

  if (!animate || reducedMotion) {
    populateActiveLeaf(nextTabId);
    return;
  }

  const pageWidth = activeLeaf.offsetWidth;
  const oldHeight = activeLeaf.offsetHeight;

  if (direction === 'forward') {
    // Freeze the outgoing page as a flexible curling sheet above the newly revealed page
    const outgoingSnap = createCleanLeafSnapshot(activeLeaf);
    populateActiveLeaf(nextTabId);

    curlLayer.style.height = `${oldHeight}px`;
    const strips = buildCurledStripChain(outgoingSnap, pageWidth, oldHeight);
    curlLayer.appendChild(strips[0].el);

    const startTime = performance.now();
    const tick = (now) => {
      const raw = Math.min(1, (now - startTime) / CURL_DURATION_MS);
      // Gentle physical ease (slightly slower initial finger bend, silky deceleration)
      const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const leafOpacity = 1 - smoothstep(0.76, 1.0, raw);
      applyCurlPose(strips, underShadow, p, leafOpacity);

      if (raw < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        clearCurlAnimation();
      }
    };
    applyCurlPose(strips, underShadow, 0, 1);
    state.rafId = requestAnimationFrame(tick);
  } else {
    // Keep the old page visible underneath while the earlier page uncurls rightward down onto it
    const oldSnap = createCleanLeafSnapshot(activeLeaf);
    populateActiveLeaf(nextTabId);
    const nextSnap = createCleanLeafSnapshot(activeLeaf);
    const nextHeight = activeLeaf.offsetHeight;
    const curlHeight = Math.max(oldHeight, nextHeight);

    activeLeaf.style.visibility = 'hidden';
    const flatBackdrop = oldSnap;
    flatBackdrop.style.position = 'absolute';
    flatBackdrop.style.inset = '0';
    flatBackdrop.style.height = `${oldHeight}px`;
    flatBackdrop.style.zIndex = '1';

    const shadowOverlay = document.createElement('div');
    shadowOverlay.className = 'under-shadow';
    shadowOverlay.style.zIndex = '2';

    const strips = buildCurledStripChain(nextSnap, pageWidth, nextHeight);
    strips[0].el.style.zIndex = '3';
    strips[0].el.style.height = `${nextHeight}px`;

    curlLayer.style.height = `${curlHeight}px`;
    curlLayer.appendChild(flatBackdrop);
    curlLayer.appendChild(shadowOverlay);
    curlLayer.appendChild(strips[0].el);

    const startTime = performance.now();
    const tick = (now) => {
      const raw = Math.min(1, (now - startTime) / CURL_DURATION_MS);
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const p = 1 - eased; // uncurl from flipped-left back to flat-right
      const leafOpacity = smoothstep(0.0, 0.22, raw);
      applyCurlPose(strips, shadowOverlay, p, leafOpacity);

      if (raw < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        clearCurlAnimation();
      }
    };
    applyCurlPose(strips, shadowOverlay, 1, 0);
    state.rafId = requestAnimationFrame(tick);
  }
}

/* ============================================================================
   UI Interactions
   ========================================================================== */

function bindLeafInteractions() {
  const leaf = document.getElementById('active-leaf');

  leaf.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', copyEmail);
  });

  leaf.querySelectorAll('[data-jump-tab]').forEach(btn => {
    btn.addEventListener('click', () => navigateToTab(btn.dataset.jumpTab));
  });

  leaf.querySelectorAll('[data-toggle-tile]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleTile;
      const tile = leaf.querySelector(`[data-tile-id="${id}"]`);
      if (!tile) return;
      const isOpen = state.expanded.has(id);
      if (isOpen) {
        state.expanded.delete(id);
        tile.setAttribute('data-open', 'false');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        state.expanded.add(id);
        tile.setAttribute('data-open', 'true');
        btn.setAttribute('aria-expanded', 'true');
      }
      updateExpandButtonLabel();
    });
  });
}

function renderTabs() {
  const desktopTabs = document.getElementById('desktop-tabs');
  const mobileTabs = document.getElementById('mobile-tabs');

  desktopTabs.innerHTML = TABS.map(tab => `
    <button type="button" class="side-tab" role="tab"
      id="tab-desktop-${tab.id}"
      data-tab="${tab.id}"
      aria-selected="${state.tab === tab.id}"
      style="background-color: ${tab.color};">
      <span class="side-tab-num">${tab.num}</span>
      <span>${escapeHtml(tab.label)}</span>
    </button>
  `).join('');

  mobileTabs.innerHTML = TABS.map(tab => `
    <button type="button" class="mobile-tab" role="tab"
      data-tab="${tab.id}"
      aria-selected="${state.tab === tab.id}"
      style="background-color: ${tab.color};">
      <span class="mobile-tab-num">${tab.num}</span>
      <span>${escapeHtml(tab.label)}</span>
    </button>
  `).join('');

  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => navigateToTab(btn.dataset.tab));
  });
}

function updateTabSelection() {
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === state.tab));
  });
}

function getVisibleTileIds() {
  const nodes = document.querySelectorAll('#leaf-body [data-tile-id]');
  return Array.from(nodes, el => el.dataset.tileId);
}

function updateExpandButtonLabel() {
  const btn = document.getElementById('btn-expand-all');
  const visible = getVisibleTileIds();
  if (visible.length === 0) {
    btn.style.display = 'none';
    return;
  }
  btn.style.display = '';
  const allOpen = visible.every(id => state.expanded.has(id));
  btn.textContent = allOpen ? 'Collapse All' : 'Expand All';
}

function applyDeskTheme() {
  document.documentElement.setAttribute('data-desk', state.desk);
  const btn = document.getElementById('btn-desk-toggle');
  btn.textContent = state.desk === 'warm' ? 'Desk: Warm' : 'Desk: Slate';
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2200);
}

function copyEmail() {
  const fallback = () => {
    const area = document.createElement('textarea');
    area.value = RESUME.email;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast('Copied: ' + RESUME.email);
    } catch (_) {
      showToast(RESUME.email);
    }
    document.body.removeChild(area);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(RESUME.email)
      .then(() => showToast('Copied: ' + RESUME.email))
      .catch(fallback);
  } else {
    fallback();
  }
}

/* ============================================================================
   Boot & Global Controls
   ========================================================================== */

document.getElementById('btn-prev-page').addEventListener('click', (e) => {
  const target = e.currentTarget.dataset.targetTab;
  if (target) navigateToTab(target);
});

document.getElementById('btn-next-page').addEventListener('click', (e) => {
  const target = e.currentTarget.dataset.targetTab;
  if (target) navigateToTab(target);
});

document.getElementById('btn-expand-all').addEventListener('click', () => {
  const visible = getVisibleTileIds();
  if (visible.length === 0) return;
  const allOpen = visible.every(id => state.expanded.has(id));
  visible.forEach(id => {
    if (allOpen) state.expanded.delete(id);
    else state.expanded.add(id);
    const tile = document.querySelector(`#leaf-body [data-tile-id="${id}"]`);
    const trigger = document.querySelector(`#leaf-body [data-toggle-tile="${id}"]`);
    if (tile) tile.setAttribute('data-open', String(!allOpen));
    if (trigger) trigger.setAttribute('aria-expanded', String(!allOpen));
  });
  updateExpandButtonLabel();
});

document.getElementById('btn-desk-toggle').addEventListener('click', () => {
  state.desk = state.desk === 'warm' ? 'slate' : 'warm';
  try {
    localStorage.setItem('vg-notebook-desk', state.desk);
  } catch (_) {}
  applyDeskTheme();
});

window.addEventListener('hashchange', () => {
  const next = readInitialTab();
  if (next !== state.tab) {
    navigateToTab(next, { updateHash: false });
  }
});

// Keyboard arrow navigation between bookmark pages
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const idx = getTabIndex(state.tab);
  if (e.key === 'ArrowRight' && idx < TABS.length - 1) {
    navigateToTab(TABS[idx + 1].id);
  } else if (e.key === 'ArrowLeft' && idx > 0) {
    navigateToTab(TABS[idx - 1].id);
  }
});

applyDeskTheme();
renderTabs();
populateActiveLeaf(state.tab);
