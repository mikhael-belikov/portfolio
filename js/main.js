/* ═══════════════════════════════════════════
   main.js — Theme switcher, modal, HUD, hero interactions
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  const DIM_META = {
    hub:             { index: 0, label: 'HUB' },
    propdesign:      { index: 1, label: 'PROP DESIGN' },
    characterdesign: { index: 2, label: 'CHARACTER DESIGN' },
    gamedesign:      { index: 3, label: 'GAME DESIGN' },
    storytelling:    { index: 4, label: 'STORYTELLING' },
    culture:         { index: 5, label: 'GAMING CULTURE' },
    about:           { index: 6, label: 'ABOUT ME' },
    skills:          { index: 7, label: 'SKILLS' },
    achievements:    { index: 8, label: 'ACHIEVEMENTS' }
  };

  const PROJECT_DATA = {
    'party-monger': {
      title: 'The Party-Monger',
      subtitle: 'Hero Prop & Physical Build',
      brief: 'Design and physically fabricate a real-life scale signature weapon/prop tied directly to your original character\'s theme, personality, and world.',
      pipeline: 'Pre-viz ideation sketches → Moodboard → Naming & Lore ("The Party-Monger") → Digital Asset Book → Physical mixed-media fabrication (walnut-shell gauntlet with brass knuckles, sharp edges, metal rings, leather, and hanging chains).',
      tools: ['Prop Design', 'Photoshop', 'Physical Prototyping'],
    },
    'wallet-chucks': {
      title: 'Wallet-Chucks',
      subtitle: 'Everyday Object Weaponization',
      brief: 'Transform an ordinary everyday item into a functional combat weapon.',
      pipeline: 'Ideation & mechanism breakdown transforming a standard wallet into nunchuck-inspired close-quarters weaponry.',
      tools: ['Concept Art', 'Mechanism Design', 'Illustration'],
    },
    'robocop-helmets': {
      title: 'RoboCop Helmet — 3-Era Cultural Redesign',
      subtitle: '3-Era Cultural Redesign',
      brief: 'Analyze an iconic prop from film/media for proportions and design language, then reimagine it across three distinct historical/cultural eras.',
      pipeline: 'Original helmet proportion & material breakdown → 3 Era Redesigns: Feudal Japanese (Samurai Kabuto), Soviet Cold War Tactical, and 15th-Century European Gothic Sallet.',
      tools: ['Concept Art', 'Hard-Surface Design', 'Photoshop'],
    },
    'madness-study': {
      title: 'Style Study — Madness: Project Nexus',
      subtitle: 'Visual Art Direction Deconstruction',
      brief: 'Deconstruct the character design and visual art direction of an existing game or animated series in depth.',
      pipeline: 'Analytical presentation deck breaking down Madness: Project Nexus\'s signature "Nevadean beanie-bag" body construction, floating limbs, silhouette readability, and gritty combat aesthetic.',
      tools: ['Analysis', 'Character Design', 'Presentation'],
    },
    'manny-chipmunk': {
      title: 'Manny the Chipmunk',
      subtitle: 'Original Character IP',
      brief: 'Create an original character from scratch with complete lore, visual identity, and production sheets.',
      pipeline: 'Iterative silhouette/concept explorations → Final Photoshop line art & color palettes → Full turnaround sheet, 5-expression sheet, action/dance poses, and an 11-slide lore & asset presentation.',
      tools: ['Character Design', 'Illustration', 'Photoshop'],
    },
    'pawtector': {
      title: 'PAWTECTOR',
      subtitle: 'One-Button Endless Runner',
      brief: 'Design and build a playable one-button game prototype using AI-assisted workflows alongside formal systems documentation.',
      pipeline: 'MDA-framework Game Concept & Systems Design Proposal (with competitive breakdowns of Jetpack Joyride, Alto\'s Adventure, and Vector 2), custom sprite sheets, GMTK-style physics tuning controls, and playable HTML build.',
      tools: ['Game Design', 'Unity', 'C#', 'UI/UX'],
    },
    'walnautr': {
      title: 'WALNAUTR',
      subtitle: 'Manny\'s World — 2.5D Arena Prototype & Pitch',
      brief: 'Develop a playable game prototype and full studio-ready game pitch document.',
      pipeline: 'Playable 2.5D arena combat prototype (45° Cult of the Lamb-style camera, melee/ranged enemy AI, weapon-switching between The Party-Monger gauntlet and sword+gun) + full Game Pitch Deck & Lore Bible (starring Manny, God of Party, battling a rival party-monopolizing chipmunk who is secretly the Devil in disguise).',
      tools: ['Unity', 'C#', 'Game Design', 'Animation'],
    },
    'eschaton': {
      title: 'Eschaton Protocol',
      subtitle: 'Short Animated Film Teaser & Full Script',
      brief: 'Build a story and AI-assisted animated teaser trailer around three prompt words: Steampunk, Daft Metal, and Eschaton.',
      pipeline: 'In a desaturated 9-to-5 world, corporate drone Arthur awakens as a conduit for Emerald Green Daft Metal—a rebellious cosmic energy triggered by music and pure human emotion—when clockwork invaders led by the skyscraper-sized titan Petite Ben breach reality with oppressive Victorian Blue Rays. Includes both the 5-Act Trailer Script and the Full Feature-Length Story Arc (Arthur, Stella, Ron, Paul, and the orbital Anchor clash).',
      tools: ['Screenwriting', 'AI Animation', 'Storytelling'],
    },
    'fifty-hours': {
      title: 'The 50 Hours',
      subtitle: 'Psychological Horror Narrative',
      brief: 'Write a standalone original genre short story.',
      pipeline: 'John, a hollow, heavily medicated accountant in South Woodbury, Ohio, flushes his pills and sets out on a 50-hour road trip along I-40 to California to finally feel alive—unwittingly unleashing a violent, dissociative parasomnia that turns his cross-country drive into a trail of butchered crime scenes pursued by FBI Agents Jericho and Stan, culminating in a tragic full-circle collision beneath the "WELCOME TO CALIFORNIA" sign.',
      tools: ['Creative Writing', 'Psychological Horror', 'Narrative'],
    },
    'sem3-storytelling': {
      title: 'Semester 3 Storytelling Assignments',
      subtitle: 'Narrative Adaptation & Character Studies',
      brief: 'Complete semester coursework covering narrative adaptation and character design exercises.',
      pipeline: '3-Part Personal-to-Game Narrative Adaptation (Ellie Barbara & Professor Brown), Seven Deadly Sins Mischievous Trap-Setter Character Study, and 2D Unity Narrative Game (GitHub).',
      tools: ['Unity', 'Narrative Design', 'Character Study'],
    },
    'violence-research': {
      title: 'Effect of Violence in Video Games on Human Psychological Behavior',
      subtitle: 'Research Paper & Presentation',
      brief: 'Conduct academic research and present findings on a critical topic in gaming culture.',
      pipeline: 'Full research paper and slide deck examining virtual violence, catharsis vs. aggression debates, and emotional self-regulation.',
      tools: ['Research', 'Academic Writing', 'Data Analysis'],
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
          hudLabel.textContent = `DIM // 0${meta.index}: ${meta.label}`;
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
      modalVisuals.innerHTML = '<div class="visual-placeholder"><svg viewBox="0 0 48 48" width="48" height="48"><rect x="6" y="10" width="36" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="18" cy="22" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 32l10-8 8 6 8-10 10 12" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><p>Deliverables & visuals will be added here</p></div>';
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

})();
