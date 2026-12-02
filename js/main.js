/* ═══════════════════════════════════════════
   main.js — Theme switcher, modal, HUD, hero interactions
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  const DIM_META = {
    hub:             { index: 0, label: 'HUB' },
    prototypes:      { index: 1, label: 'GAME PROTOTYPES' },
    signedout:       { index: 2, label: 'SIGNED OUT' },
    propdesign:      { index: 3, label: 'PROP DESIGN' },
    characterdesign: { index: 4, label: 'CHARACTER DESIGN' },
    gamedesign:      { index: 5, label: 'GAME DESIGN' },
    personalproject: { index: 6, label: 'PERSONAL PROJECT' },
    storytelling:    { index: 7, label: 'STORYTELLING' },
    culture:         { index: 8, label: 'GAMING CULTURE' },
    about:           { index: 9, label: 'ABOUT ME' },
    skills:          { index: 10, label: 'SKILLS' },
    achievements:    { index: 11, label: 'ACHIEVEMENTS' }
  };

  const PROJECT_DATA = {
    'pawtector-proto': {
      title: 'PAWTECTOR',
      subtitle: 'One-Button Endless Runner',
      brief: 'A one-button endless runner where you protect a puppy from obstacles. Tap or click to jump — time it right to survive.',
      pipeline: 'Built with HTML5 Canvas and vanilla JavaScript. Features GMTK-style physics tuning, custom sprite sheets, and responsive touch/click controls.',
      tools: ['HTML5 Canvas', 'JavaScript', 'Game Physics'],
      playUrl: 'work/Game Prototypes/PAWTECTOR_prototype-v5.html',
    },
    'walnautr-proto': {
      title: 'WALNAUTR',
      subtitle: '2.5D Arena Brawler',
      brief: 'A 2.5D arena combat prototype featuring melee/ranged combat, enemy AI, and weapon-switching mechanics.',
      pipeline: 'Built with HTML5. Features 45° Cult of the Lamb-style camera, melee/ranged enemy AI, and weapon-switching between The Party-Monger gauntlet and sword+gun.',
      tools: ['HTML5 Canvas', 'JavaScript', 'AI Pathfinding'],
      playUrl: 'work/Game Prototypes/party_crasher_2_5d_action_brawler_prototype.html',
    },
    'offpath-proto': {
      title: 'Off Path',
      subtitle: '1st Place Winner — Indie Harbour Game Jam (August 2026)',
      brief: 'A browser-based narrative adventure built in a team of four (4d1t7a, roreverover, ANirban14, Ash) using the Wick Editor. Stepping off the beaten path puts players face-to-face with demons, eccentric locals, and the direct consequences of their own choices.',
      pipeline: 'Theme: "The Road Less Travelled". Subverted the prompt with dark humor and consequence-driven dialogue encounters. Adapted to a last-minute engine switch mid-jam to deliver a functional web build before the deadline. Placed first in the Indian indie developer community jam, judged across Fun, Theme, Artwork, Audio, and Narrative. Engine: Wick Editor (Web/HTML5), JavaScript. Team size: 4. Development window: 5 days (August 4–9, 2026). AI Policy: 100% hand-crafted art, narrative, and audio; AI used strictly for basic code assistance.',
      tools: ['Wick Editor', 'JavaScript', 'HTML5', 'Narrative Design', 'Game Jam'],
      externalUrl: 'https://4d1t7a.itch.io/off-path',
    },
    'signedout': {
      title: 'Signed Out',
      subtitle: 'Horror Survival Game Concept & Teaser — Teacher\'s Day Showcase (Semester 1)',
      brief: 'A first-person survival horror teaser set inside a 1:1 3D recreation of the École Intuit Lab Delhi campus. Built during Semester 1 as a tribute to college mentors, the narrative centers on students trapped after hours under a punishing assignment deadline ("produce 3,000 swatches before leaving") as the familiar campus corridors turn hostile after dark.',
      pipeline: 'Modeled the full interior layout of École Intuit Lab Delhi — classrooms, reception, lounges, and vending areas — from real-world spatial reference. Used low-key directional lighting, harsh shadows, and flickering practicals in Blender to transform everyday academic spaces into claustrophobic horror environments. Combined comic-style story panels, Hindi voice acting, and diegetic sound cues to ground the horror premise in student life. 1-week sprint for Teacher\'s Day. Role: 3D Environment Artist & Teaser Creator (Team Lab One / Nishe Studios).',
      tools: ['Blender', '3D Environment', 'Lighting', 'Video Editing', 'Horror'],
      files: [
        {name: 'Final Teaser Video (Google Drive)', path: 'https://drive.google.com/drive/folders/1hM6lbp0bLG83va29UYH0RElWbKLGZ0AE?usp=drive_link', external: true},
      ],
    },
    'party-monger': {
      title: 'The Party-Monger',
      subtitle: 'Hero Prop & Physical Build',
      brief: 'Design and physically fabricate a real-life scale signature weapon/prop tied directly to your original character\'s theme, personality, and world.',
      pipeline: 'Pre-viz ideation sketches → Moodboard → Naming & Lore ("The Party-Monger") → Digital Asset Book → Physical mixed-media fabrication (walnut-shell gauntlet with brass knuckles, sharp edges, metal rings, leather, and hanging chains).',
      tools: ['Prop Design', 'Photoshop', 'Physical Prototyping'],
      images: ['work/Prop Design/Gloves/gloves (1).png'],
      files: [{name: 'Digital Asset Book (PDF)', path: 'work/Prop Design/Gloves/Digital Asset Book_ The Party-Monger (Mandy - Game Prop & Asset Design) (2) (1).pdf'}],
    },
    'wallet-chucks': {
      title: 'Wallet-Chucks',
      subtitle: 'Everyday Object Weaponization',
      brief: 'Transform an ordinary everyday item into a functional combat weapon.',
      pipeline: 'Ideation & mechanism breakdown transforming a standard wallet into nunchuck-inspired close-quarters weaponry.',
      tools: ['Concept Art', 'Mechanism Design', 'Illustration'],
      images: ['work/Prop Design/Wallet/Final.png', 'work/Prop Design/Wallet/THUMNAIL.jpeg'],
    },
    'robocop-helmets': {
      title: 'RoboCop Helmet — 3-Era Cultural Redesign',
      subtitle: '3-Era Cultural Redesign',
      brief: 'Analyze an iconic prop from film/media for proportions and design language, then reimagine it across three distinct historical/cultural eras.',
      pipeline: 'Original helmet proportion & material breakdown → 3 Era Redesigns: Feudal Japanese (Samurai Kabuto), Soviet Cold War Tactical, and 15th-Century European Gothic Sallet.',
      tools: ['Concept Art', 'Hard-Surface Design', 'Photoshop'],
      images: ['work/Prop Design/Robocop/THUMNAIL.png', 'work/Prop Design/Robocop/image.png', 'work/Prop Design/Robocop/robocop2 (1).png', 'work/Prop Design/Robocop/robocop5 (1).png'],
    },
    'madness-study': {
      title: 'Style Study — Madness: Project Nexus',
      subtitle: 'Visual Art Direction Deconstruction',
      brief: 'Deconstruct the character design and visual art direction of an existing game or animated series in depth.',
      pipeline: 'Analytical presentation deck breaking down Madness: Project Nexus\'s signature "Nevadean beanie-bag" body construction, floating limbs, silhouette readability, and gritty combat aesthetic.',
      tools: ['Analysis', 'Character Design', 'Presentation'],
      files: [{name: 'Character Analysis (PDF)', path: 'work/Character Design/character design_game character analysis.pdf'}],
    },
    'manny-chipmunk': {
      title: 'Manny the Chipmunk',
      subtitle: 'Original Character IP',
      brief: 'Create an original character from scratch with complete lore, visual identity, and production sheets.',
      pipeline: 'Iterative silhouette/concept explorations → Final Photoshop line art & color palettes → Full turnaround sheet, 5-expression sheet, action/dance poses, and an 11-slide lore & asset presentation.',
      tools: ['Character Design', 'Illustration', 'Photoshop'],
      images: ['work/Character Design/thumnail.png', 'work/Character Design/manny_final_sketch (1).png', 'work/Character Design/manny_final_line-art (1).png', 'work/Character Design/manny_colorgraded (1).png', 'work/Character Design/manny_finaldrafts (1).png', 'work/Character Design/manny_actionpose (1).png'],
      files: [{name: 'Character Concept & Inspiration (DOCX)', path: 'work/Character Design/Manny the Chipmunk — Character Concept, Context & Inspiration (1).docx'}],
    },
    'pawtector': {
      title: 'PAWTECTOR',
      subtitle: 'Game Pitch & Design Docs',
      brief: 'Design and build a playable one-button game prototype using AI-assisted workflows alongside formal systems documentation.',
      pipeline: 'MDA-framework Game Concept & Systems Design Proposal (with competitive breakdowns of Jetpack Joyride, Alto\'s Adventure, and Vector 2), custom sprite sheets, GMTK-style physics tuning controls, and playable HTML build.',
      tools: ['Game Design', 'MDA Framework', 'UI/UX'],
      files: [
        {name: 'Game Pitch Document (DOCX)', path: 'work/Game Design/PAWTECTOR - Final Game Pitch Document.docx'},
        {name: 'PAWTECTOR Pitch (PDF)', path: 'work/Game Design/PAWTECTOR.pdf'},
        {name: 'PAWTECTOR Game Pitch (PDF)', path: 'work/Game Design/PAWTECTOR_ Game Pitch.pdf'},
        {name: 'Midterm Presentation (PPTX)', path: 'work/Game Design/Pawtector_Aditya_MidTerm_GameDesign.pptx'},
      ],
    },
    'gd-analysis': {
      title: 'Game Pitches & Analysis',
      subtitle: 'Competitive Game Design Breakdowns',
      brief: 'In-depth game design analyses using the MDA framework, breaking down mechanics, dynamics, and aesthetics of successful mobile runner and action games.',
      pipeline: 'Comprehensive competitive breakdowns of Alto\'s Adventure, Jetpack Joyride, and Vector 2 — examining core loops, progression systems, monetisation models, art direction, and player retention strategies.',
      tools: ['Game Design', 'MDA Framework', 'Analysis'],
      files: [
        {name: 'Alto\'s Adventure Analysis (PDF)', path: 'work/Game Design/Alto\'s Adventure — Complete Game Design Analysis.pdf'},
        {name: 'Jetpack Joyride Analysis (PDF)', path: 'work/Game Design/Jetpack Joyride — Complete Game Design Analysis.pdf'},
        {name: 'Vector 2 Analysis (PDF)', path: 'work/Game Design/Vector 2 — Complete Game-Design Analysis (1).pdf'},
      ],
    },
    'walnautr': {
      title: 'WALNAUTR',
      subtitle: 'Game Pitch & Lore Bible',
      brief: 'Develop a full studio-ready game pitch document and lore bible for a 2.5D arena combat game.',
      pipeline: 'Full Game Pitch Deck & Lore Bible starring Manny, God of Party, battling a rival party-monopolizing chipmunk who is secretly the Devil in disguise. Includes 45° Cult of the Lamb-style camera, melee/ranged enemy AI design, and weapon-switching mechanics.',
      tools: ['Game Design', 'Narrative Design', 'Animation'],
    },
    'eschaton': {
      title: 'Eschaton Protocol',
      subtitle: 'Short Animated Film Teaser & Full Script',
      brief: 'Build a story and AI-assisted animated teaser trailer around three prompt words: Steampunk, Daft Metal, and Eschaton.',
      pipeline: 'In a desaturated 9-to-5 world, corporate drone Arthur awakens as a conduit for Emerald Green Daft Metal—a rebellious cosmic energy triggered by music and pure human emotion—when clockwork invaders led by the skyscraper-sized titan Petite Ben breach reality with oppressive Victorian Blue Rays. Includes both the 5-Act Trailer Script and the Full Feature-Length Story Arc (Arthur, Stella, Ron, Paul, and the orbital Anchor clash).',
      tools: ['Screenwriting', 'AI Animation', 'Storytelling'],
      images: ['work/Personal Project/arthur.png', 'work/Personal Project/stella.png', 'work/Personal Project/ron.png', 'work/Personal Project/paul.png', 'work/Personal Project/ben.png', 'work/Personal Project/anchor.png', 'work/Personal Project/ore.png', 'work/Personal Project/assault.png', 'work/Personal Project/assaukt.png', 'work/Personal Project/brute.png', 'work/Personal Project/pawn.png', 'work/Personal Project/snipert.png', 'work/Personal Project/nissan.png', 'work/Personal Project/belt.png', 'work/Personal Project/daft ray.png', 'work/Personal Project/victorian rays.png', 'work/Personal Project/firecracekr.png', 'work/Personal Project/launcerh.png', 'work/Personal Project/npc1.png', 'work/Personal Project/npc2.png', 'work/Personal Project/npc3.png', 'work/Personal Project/npc4.png', 'work/Personal Project/npc5.png', 'work/Personal Project/1.1.png', 'work/Personal Project/1.2.png', 'work/Personal Project/1.3.png', 'work/Personal Project/1.4.png', 'work/Personal Project/1.5.png', 'work/Personal Project/2.1.png', 'work/Personal Project/2.2.png', 'work/Personal Project/2.3.png', 'work/Personal Project/2.4.png', 'work/Personal Project/3.1.png', 'work/Personal Project/3.2.png', 'work/Personal Project/3.3.png', 'work/Personal Project/3.4.png', 'work/Personal Project/3.5.png', 'work/Personal Project/3.6.png', 'work/Personal Project/4.1.png', 'work/Personal Project/4.2.png', 'work/Personal Project/4.3.png', 'work/Personal Project/4.4.png', 'work/Personal Project/5.1.png', 'work/Personal Project/5.2.png', 'work/Personal Project/5.3.png', 'work/Personal Project/5.4.png', 'work/Personal Project/6.1.png', 'work/Personal Project/6.2.png', 'work/Personal Project/6.3.png', 'work/Personal Project/6.4.png'],
      files: [
        {name: 'Teaser & Assets (Google Drive)', path: 'https://drive.google.com/drive/folders/1LhW_3V_cwd7PVS-VKeiCzK2bnqLQ7YDa?usp=sharing', external: true},
        {name: 'Trailer Script & Story (DOCX)', path: "work/Personal Project/TRAILER'S Story & Script.docx"},
        {name: 'Daft Energy Brief (DOCX)', path: 'work/Personal Project/DAFT ENERGY BRIEF.docx'},
        {name: 'Daft Ore Firecracker (DOCX)', path: 'work/Personal Project/DAFT ORE FIRECRACKER.docx'},
      ],
    },
    'fifty-hours': {
      title: 'The 50 Hours',
      subtitle: 'Psychological Horror Narrative',
      brief: 'Write a standalone original genre short story.',
      pipeline: 'John, a hollow, heavily medicated accountant in South Woodbury, Ohio, flushes his pills and sets out on a 50-hour road trip along I-40 to California to finally feel alive—unwittingly unleashing a violent, dissociative parasomnia that turns his cross-country drive into a trail of butchered crime scenes pursued by FBI Agents Jericho and Stan, culminating in a tragic full-circle collision beneath the "WELCOME TO CALIFORNIA" sign.',
      tools: ['Creative Writing', 'Psychological Horror', 'Narrative'],
      files: [{name: 'Story — Raw Draft (DOCX)', path: 'work/Storytelling/Story - RAW, not refined SEM1.docx'}],
    },
    'sem3-storytelling': {
      title: 'Semester 3 Storytelling Assignments',
      subtitle: 'Narrative Adaptation & Character Studies',
      brief: 'Complete semester coursework covering narrative adaptation and character design exercises.',
      pipeline: '3-Part Personal-to-Game Narrative Adaptation (Ellie Barbara & Professor Brown), Seven Deadly Sins Mischievous Trap-Setter Character Study, and 2D Unity Narrative Game (GitHub).',
      tools: ['Unity', 'Narrative Design', 'Character Study'],
      files: [
        {name: 'Task 1: Video Game Concept (DOCX)', path: 'work/Storytelling/Assignment 1 - Task 1_ Video Game Concept SEM3.docx'},
        {name: 'Task 2: Board Game Concept (DOCX)', path: 'work/Storytelling/Assignment 1 - Task 2_ Board Game Concept SEM3.docx'},
        {name: 'Task 3: One Button Game (DOCX)', path: 'work/Storytelling/Assignment 1 - Task 3_ One Button Game SEM3.docx'},
        {name: 'Storytelling Class 2 (DOCX)', path: 'work/Storytelling/Assignment 2 - Storytelling Class 2 SEM3.docx'},
        {name: 'Assignment 2 SEM1 (PDF)', path: 'work/Storytelling/Assignment 2 SEM1.pdf'},
      ],
    },
    'violence-research': {
      title: 'Effect of Violence in Video Games on Human Psychological Behavior',
      subtitle: 'Research Paper & Presentation',
      brief: 'Conduct academic research and present findings on a critical topic in gaming culture.',
      pipeline: 'Full research paper and slide deck examining virtual violence, catharsis vs. aggression debates, and emotional self-regulation.',
      tools: ['Research', 'Academic Writing', 'Data Analysis'],
      files: [
        {name: 'Final Research Paper (PDF)', path: 'work/Gaming culture/Violence in Video Games and its Effects on Human Behaviour - Final Draft.pdf'},
        {name: 'Rough Research Notes (PDF)', path: 'work/Gaming culture/Rough Research Notes - Violence in Video Games RP (1).pdf'},
        {name: 'Notes to Research Paper (DOCX)', path: 'work/Gaming culture/Notes to research paper (1).docx'},
      ],
    },
    'gd-midterm': {
      title: 'Game Design Fundamentals — Midterm',
      subtitle: 'Midterm Assignment',
      brief: 'Midterm assessment covering core game design fundamentals and theory.',
      pipeline: 'Written examination of game design principles, mechanics, dynamics, aesthetics, and player experience frameworks.',
      tools: ['Game Design', 'Theory', 'Academic Writing'],
      files: [{name: 'Midterm Assignment (PDF)', path: 'work/Game Design/Game_Design_Fundamentals_Midterm_Assignment.pdf'}],
    }
  };

  // ── IntersectionObserver: Theme Switcher ──
  const sections = document.querySelectorAll('.dimension');
  const hudLabel = document.getElementById('hud-dim-label');
  const hudPills = document.querySelectorAll('.hud-pill');

  const dimObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const dim = entry.target.dataset.dim;
        if (!dim) return;
        document.body.dataset.dimension = dim;
        const meta = DIM_META[dim];
        if (meta && hudLabel) {
          hudLabel.textContent = 'DIM // ' + (meta.index < 10 ? '0' : '') + meta.index + ': ' + meta.label;
        }
        hudPills.forEach(p => {
          p.classList.toggle('active', p.dataset.target === dim);
        });
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => dimObserver.observe(s));

  // ── Scroll Reveal ──
  const revealEls = document.querySelectorAll('.dim-header, .project-card');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  // ── HUD Navigation ──
  document.querySelectorAll('[data-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      const section = document.getElementById(`dim-${target}`);
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ── Project Modal (Split View) ──
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalBrief = document.getElementById('modal-brief');
  const modalPipeline = document.getElementById('modal-pipeline');
  const modalTools = document.getElementById('modal-tools');
  const modalVisuals = document.getElementById('modal-visuals');

  document.querySelectorAll('.project-card[data-project]').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.project;
      const data = PROJECT_DATA[id];
      if (!data || !modal) return;
      modalTitle.textContent = data.title;
      modalSubtitle.textContent = data.subtitle;
      modalBrief.textContent = data.brief;
      modalPipeline.textContent = data.pipeline;
      modalTools.innerHTML = data.tools
        .map(t => `<span class="modal-tag">${t}</span>`)
        .join('');
      let visualsHTML = '';
      if (data.playUrl) {
        visualsHTML += '<div class="modal-play-container">';
        visualsHTML += '<iframe class="modal-play-iframe" src="' + encodeURI(data.playUrl) + '" sandbox="allow-scripts allow-same-origin" loading="lazy"></iframe>';
        visualsHTML += '<a class="modal-play-btn" href="' + encodeURI(data.playUrl) + '" target="_blank" rel="noopener noreferrer">';
        visualsHTML += '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>';
        visualsHTML += ' Play Full Screen</a>';
        visualsHTML += '</div>';
      }
      if (data.externalUrl) {
        visualsHTML += '<div class="modal-play-container">';
        visualsHTML += '<a class="modal-play-btn" href="' + encodeURI(data.externalUrl) + '" target="_blank" rel="noopener noreferrer">';
        visualsHTML += '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>';
        visualsHTML += ' Play on itch.io</a>';
        visualsHTML += '</div>';
      }
      if (data.images && data.images.length) {
        visualsHTML += '<div class="modal-gallery">';
        data.images.forEach(src => {
          visualsHTML += '<img class="modal-img" src="' + encodeURI(src) + '" alt="" loading="lazy">';
        });
        visualsHTML += '</div>';
      }
      if (data.files && data.files.length) {
        visualsHTML += '<div class="modal-files">';
        data.files.forEach(f => {
          visualsHTML += '<a class="modal-file-link" href="' + encodeURI(f.path) + '" target="_blank" rel="noopener noreferrer">' + f.name + '</a>';
        });
        visualsHTML += '</div>';
      }
      if (!visualsHTML) {
        visualsHTML = '<div class="visual-placeholder"><svg viewBox="0 0 48 48" width="48" height="48"><rect x="6" y="10" width="36" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="18" cy="22" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 32l10-8 8 6 8-10 10 12" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><p>Deliverables & visuals will be added here</p></div>';
      }
      modalVisuals.innerHTML = visualsHTML;
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    if (modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // ═══════════════════════════════════════════
  // Hero Title — Typing Animation on Hover
  // ═══════════════════════════════════════════
  const heroTitle = document.getElementById('hero-title');
  if (heroTitle) {
    const ORIGINAL = 'ADITYA SHARMA';
    const SEQUENCE = ['4D1T7A', 'MIKHAEL', 'ADITYA SHARMA'];
    const TYPE_SPEED = 70;
    const DELETE_SPEED = 40;
    const PAUSE_AFTER_WORD = 400;

    let animating = false;
    let cancelAnim = false;
    let hasPlayed = false;
    let sleepCleanup = null;

    function setTitleText(text, showCursor) {
      heroTitle.textContent = '';
      heroTitle.appendChild(document.createTextNode(text));
      if (showCursor) {
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        heroTitle.appendChild(cursor);
      }
    }

    function sleep(ms) {
      return new Promise(resolve => {
        if (cancelAnim) { resolve(); return; }
        const id = setTimeout(resolve, ms);
        sleepCleanup = () => { clearTimeout(id); resolve(); };
      });
    }

    async function typeWord(word) {
      for (let i = 0; i <= word.length; i++) {
        if (cancelAnim) return;
        setTitleText(word.slice(0, i), true);
        await sleep(TYPE_SPEED);
      }
    }

    async function deleteWord(word) {
      for (let i = word.length; i >= 0; i--) {
        if (cancelAnim) return;
        setTitleText(word.slice(0, i), true);
        await sleep(DELETE_SPEED);
      }
    }

    async function runTypingSequence() {
      if (animating) return;
      animating = true;
      cancelAnim = false;

      setTitleText('', true);
      await sleep(200);

      for (let idx = 0; idx < SEQUENCE.length; idx++) {
        if (cancelAnim) break;
        await typeWord(SEQUENCE[idx]);
        if (cancelAnim) break;

        if (idx < SEQUENCE.length - 1) {
          await sleep(PAUSE_AFTER_WORD);
          if (cancelAnim) break;
          await deleteWord(SEQUENCE[idx]);
          await sleep(150);
        }
      }

      if (!cancelAnim) {
        await sleep(600);
        setTitleText(ORIGINAL, false);
        hasPlayed = true;
      }

      animating = false;
    }

    heroTitle.addEventListener('mouseenter', () => {
      if (!animating && !hasPlayed) runTypingSequence();
    });

    heroTitle.addEventListener('mouseleave', () => {
      if (animating) {
        cancelAnim = true;
        if (sleepCleanup) { sleepCleanup(); sleepCleanup = null; }
        setTimeout(() => {
          setTitleText(ORIGINAL, false);
          animating = false;
        }, 100);
      }
    });
  }

  // ═══════════════════════════════════════════
  // Hero Subtitle — Per-Character Color Highlight
  // ═══════════════════════════════════════════
  const heroSubtitle = document.getElementById('hero-subtitle');
  if (heroSubtitle) {
    const HIGHLIGHT_COLORS = ['#60a5fa', '#f472b6', '#4ade80', '#facc15'];
    const subtitleText = heroSubtitle.textContent;

    heroSubtitle.textContent = '';

    for (let i = 0; i < subtitleText.length; i++) {
      const span = document.createElement('span');
      span.className = 'char-span';
      span.textContent = subtitleText[i];
      heroSubtitle.appendChild(span);
    }

    let colorIndex = 0;

    heroSubtitle.addEventListener('mouseover', (e) => {
      if (e.target.classList.contains('char-span') && e.target.textContent.trim()) {
        e.target.style.color = HIGHLIGHT_COLORS[colorIndex % HIGHLIGHT_COLORS.length];
        e.target.classList.add('highlighted');
        colorIndex++;
      }
    });

    heroSubtitle.addEventListener('mouseout', (e) => {
      if (e.target.classList.contains('char-span')) {
        e.target.style.color = '';
        e.target.classList.remove('highlighted');
      }
    });
  }

  // ── Email: mailto + copy to clipboard ──
  const emailLink = document.getElementById('email-link');
  if (emailLink) {
    emailLink.addEventListener('click', function (e) {
      var addr = 'mystunknous@gmail.com';
      navigator.clipboard.writeText(addr).then(function () {
        var orig = emailLink.textContent;
        emailLink.textContent = 'Copied!';
        emailLink.classList.add('copied');
        setTimeout(function () {
          emailLink.textContent = orig;
          emailLink.classList.remove('copied');
        }, 1800);
      }).catch(function () {});
    });
  }

})();
