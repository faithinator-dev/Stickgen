(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);

  const toolList = [
    { id:'story', label:'Story', title:'Story Animation', desc:'Turn a short idea into an animated sequence with characters, props, and camera framing.', kind:'scenes', sample:'A shy boy finds a lost puppy and tries to return it home.' },
    { id:'2d', label:'2D', title:'2D Stickman Studio', desc:'Direct expressive, articulated stickman scenes with layered stages and smooth lip-sync.', kind:'scenes', sample:'A funny short story about a student who forgot an important assignment.' },
    { id:'3d', label:'3D', title:'3D Stickman Studio', desc:'Stage characters in a real-time 3D WebGL scene with lighting, camera moves, and physics.', kind:'scenes', sample:'A young explorer discovers a hidden village in the mountains.' },
    { id:'cast', label:'Cast', title:'Cast & Podcast', desc:'Pose up to 10 customized characters, add dialogue clips, and direct a multi-cam podcast.', kind:'scenes', sample:'Two friends discuss how to stay consistent while learning to code.' },
    { id:'textvideo', label:'Text', title:'Text to Video', desc:'Animate bold kinetic headlines, quotes, explainers, and vertical reels from your lines.', kind:'lines', sample:'The best time to start is now.' },
    { id:'code', label:'Code', title:'Code to Video', desc:'Write or import self-contained HTML animations and preview them in a sandboxed frame.', kind:'html', sample:'A sleek kinetic title reveal for a creative animation studio.' },
    { id:'business', label:'Explain', title:'Explainers & Ads', desc:'Build clean product stories, lessons, and short promotional clips for any audience.', kind:'scenes', sample:'A simple explainer showing how a small shop serves its customers.' },
    { id:'greetings', label:'Greet', title:'Greetings & Events', desc:'Create warm birthday messages, announcements, and playful celebration clips.', kind:'scenes', sample:'A joyful birthday greeting for a close friend.' },
    { id:'effects', label:'Motion', title:'Effects Playground', desc:'Test tactile micro-interactions, springs, and motion cues before using them in a project.', kind:'effects', sample:'A tactile spring button effect with crisp hover feedback.' }
  ];

  const iconSvg = {
    story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    '2d': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5.5" r="2.5"/><path d="M12 8v6.5M8 11l4 1.5 4-1.5M9.5 21l2.5-6.5 2.5 6.5"/></svg>',
    '3d': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
    cast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    textvideo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    business: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>',
    greetings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><rect x="2" y="7" width="20" height="5" rx="1"/><path d="M12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>',
    effects: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v4M3 5h4M19 17v4M17 19h4M14.5 4.5l-10 10L9.5 19.5l10-10-5-5z"/></svg>'
  };

  let selectedTool = toolList[0];
  let shellReady = false;
  let heroAction = 'wave';
  let heroChar = 'stickman';
  let heroBg = 'home';

  function node(tag, attrs, html) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([key, value]) => {
      if (key === 'class') el.className = value;
      else if (key === 'text') el.textContent = value;
      else el.setAttribute(key, value);
    });
    if (html !== undefined) el.innerHTML = html;
    return el;
  }
  function move(id, target) {
    const el = $(id);
    if (el && target) target.appendChild(el);
    return el;
  }

  function startHeroShowcase() {
    const canvas = $('sg-hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const t0 = performance.now();

    function drawFrame(now) {
      if (document.body.dataset.sgPage === 'landing') {
        const R = window.StickGenRenderer;
        const W = canvas.width, H = canvas.height;
        const t = (now - t0) / 1000;
        ctx.clearRect(0, 0, W, H);
        if (R) {
          const bg = R.drawStageBackground(ctx, heroBg, W, H, t, { traffic: heroBg === 'street' ? 'heavy' : 'none' });
          if (heroAction === 'duo') {
            R.drawCharacter(ctx, {
              x: W * 0.34, y: bg.groundY, scale: 1.08, dir: 1,
              kind: 'stickman', action: 'talking', expression: 'happy',
              t, accent: '#f06438', showTie: true, darkMode: bg.isDark, prop: 'book', seed: 1
            });
            R.drawCharacter(ctx, {
              x: W * 0.66, y: bg.groundY, scale: 1.05, dir: -1,
              kind: 'human_woman', action: 'waving', expression: 'happy',
              t: t + 0.5, clothes: '#355c7d', hairStyle: 'bob', darkMode: bg.isDark, seed: 2
            });
          } else {
            const x = heroAction === 'walk' || heroAction === 'run'
              ? W * (0.18 + ((t * (heroAction === 'run' ? 0.34 : 0.18)) % 0.64))
              : W * 0.5;
            R.drawCharacter(ctx, {
              x, y: bg.groundY, scale: 1.24, dir: 1,
              kind: heroChar,
              action: heroAction === 'walk' ? 'walking' : heroAction === 'run' ? 'running' : heroAction,
              expression: heroAction === 'happy' || heroAction === 'wave' ? 'happy' : heroAction === 'think' ? 'thinking' : 'neutral',
              t, accent: '#f06438', showTie: heroChar === 'stickman',
              darkMode: bg.isDark,
              prop: heroAction === 'think' ? 'question_mark' : heroAction === 'talk' ? 'microphone' : 'none',
              seed: 0
            });
          }
        }
      }
      requestAnimationFrame(drawFrame);
    }
    requestAnimationFrame(drawFrame);
  }

  function buildShell() {
    if (shellReady || !$('home') || !$('create') || !$('play')) return;
    shellReady = true;
    const main = document.querySelector('main');
    const shell = node('div', { id:'sg-app' }, `
      <header class="sg-topbar">
        <button class="sg-brand" id="sg-brand" type="button" aria-label="Go to StickGen home">
          <img src="assets/stickgen-mark.svg" alt="" width="30" height="30"><span>StickGen</span>
        </button>
        <nav class="sg-topnav" aria-label="Primary">
          <button type="button" data-nav="tools">Studios</button>
          <button type="button" data-nav="prompt">Prompt</button>
          <button type="button" data-nav="workshop">Workshop</button>
          <button type="button" data-nav="cast">Cast</button>
          <button type="button" data-nav="text">Text Video</button>
        </nav>
        <button class="sg-primary sg-top-cta" id="sg-top-start" type="button">Open Studio</button>
      </header>

      <section class="sg-page sg-page-active" id="sg-landing" aria-label="StickGen studio home">
        <div class="sg-hero">
          <div class="sg-hero-copy">
            <h1>Make stories move with expressive characters.</h1>
            <p>Direct articulated 2D stickmen, stylized casts, 3D WebGL scenes, and kinetic text reels—all in one clean browser studio with instant export.</p>
            <div class="sg-hero-actions">
              <button class="sg-primary" id="sg-start" type="button">Start animating</button>
              <button class="sg-quiet" id="sg-demo-jump" type="button">Load demo video</button>
            </div>
            <div class="sg-meta-line">
              <span>9 creative studios</span><span aria-hidden="true">·</span>
              <span>2D &amp; 3D rigs</span><span aria-hidden="true">·</span>
              <span>Local browser export</span>
            </div>
          </div>

          <div class="sg-hero-stage">
            <div class="sg-stage-frame">
              <canvas id="sg-hero-canvas" width="960" height="580" aria-label="Live animated stickman character preview"></canvas>
            </div>
            <div class="sg-stage-controls" role="group" aria-label="Preview actions">
              <button type="button" class="active" data-hero-action="wave" data-hero-char="stickman" data-hero-bg="home">Wave</button>
              <button type="button" data-hero-action="walk" data-hero-char="stickman" data-hero-bg="street">Walk</button>
              <button type="button" data-hero-action="run" data-hero-char="boy" data-hero-bg="nature">Run</button>
              <button type="button" data-hero-action="talk" data-hero-char="robot" data-hero-bg="office">Robot</button>
              <button type="button" data-hero-action="duo" data-hero-char="stickman" data-hero-bg="school">Two-shot</button>
            </div>
          </div>
        </div>

        <div class="sg-section-head" id="sg-tools">
          <div>
            <h2>Creative studios</h2>
            <p>Pick a format to build a tailored prompt or jump straight into the editing workshop.</p>
          </div>
          <span class="sg-meta-count">9 workspaces</span>
        </div>
        <div class="sg-feature-grid" id="sg-feature-grid"></div>

        <div class="sg-how">
          <div class="sg-how-title">
            <h2>From rough idea to exported clip</h2>
            <p>Your script, scenes, cast, and canvas stay connected in one straightforward workflow.</p>
          </div>
          <div class="sg-steps">
            <article><span>01</span><h3>Choose a studio</h3><p>Pick 2D stickman, 3D scene, multi-character cast, kinetic text, or HTML animation.</p></article>
            <article><span>02</span><h3>Draft or generate</h3><p>Use the prompt builder for AI scripts, or write line-by-line captions directly inside the workshop.</p></article>
            <article><span>03</span><h3>Direct and export</h3><p>Preview in real time, add a voiceover track, fine-tune poses, and record straight to video.</p></article>
          </div>
        </div>

        <div class="sg-final-cta">
          <div>
            <h2>Ready to animate your first scene?</h2>
            <p>Open the workshop with a ready-made demo cast you can edit right away.</p>
          </div>
          <button class="sg-primary" id="sg-bottom-start" type="button">Open Workshop</button>
        </div>

        <footer class="sg-footer">
          <span>StickGen Studio</span>
          <span>Browser-based 2D &amp; 3D animation</span>
        </footer>
      </section>

      <section class="sg-page" id="sg-prompt-page" aria-label="AI prompt builder">
        <div class="sg-subhead">
          <button class="sg-back" id="sg-prompt-back" type="button">All studios</button>
          <div class="sg-subhead-copy">
            <h1 id="sg-prompt-title">Build your prompt</h1>
            <p id="sg-prompt-description">Describe the story and let StickGen structure a clean scene prompt.</p>
          </div>
          <span class="sg-step-label">Step 2 of 3</span>
        </div>
        <div class="sg-prompt-layout">
          <aside class="sg-prompt-aside">
            <div class="sg-picked-tool">
              <span class="sg-picked-icon" id="sg-picked-icon"></span>
              <div><small>Selected studio</small><b id="sg-picked-name">Story Animation</b></div>
            </div>
            <p class="sg-aside-copy">Copy the generated prompt into Gemini, ChatGPT, or Claude. Bring the returned scene code back to the workshop to animate and export.</p>
            <ol class="sg-step-list">
              <li class="done"><b>01</b> Choose a studio</li>
              <li class="current"><b>02</b> Generate prompt</li>
              <li><b>03</b> Edit and export</li>
            </ol>
          </aside>
          <div class="sg-prompt-main">
            <div class="sg-ai-row">
              <label for="sg-ai-provider">AI assistant</label>
              <select id="sg-ai-provider"><option>Google Gemini</option><option>ChatGPT</option><option>Claude</option><option>Other AI assistant</option></select>
            </div>
            <div class="sg-motion-controls" id="sg-motion-controls">
              <div><label for="sg-physics-level">Physics control</label><select id="sg-physics-level"><option value="grounded">Grounded and believable</option><option value="cinematic">Cinematic exaggeration</option><option value="stylized">Stylized cartoon physics</option></select></div>
              <div><label for="sg-motion-level">Movement detail</label><select id="sg-motion-level"><option value="detailed">Detailed natural movement</option><option value="subtle">Subtle movement</option><option value="energetic">Energetic movement</option></select></div>
              <label class="sg-motion-check"><input type="checkbox" id="sg-continuity" checked> Keep characters, objects, and locations consistent across scenes</label>
            </div>
            <div id="sg-create-slot"></div>
            <div class="sg-prompt-footer">
              <p>You can skip straight into the workshop with the built-in demo scenes at any time.</p>
              <div class="sg-prompt-footer-btns">
                <button class="sg-quiet" id="sg-skip-workshop" type="button">Skip to workshop</button>
                <button class="sg-primary" id="sg-open-workshop" type="button" disabled>Continue to workshop</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="sg-page" id="sg-workshop" aria-label="Video editing workshop">
        <div class="sg-workshop-head">
          <button class="sg-back" id="sg-workshop-back" type="button">Prompt</button>
          <h1 id="sg-workshop-title">Story Animation Workshop</h1>
          <div class="sg-workshop-actions" id="sg-header-actions">
            <button class="sg-quiet sg-compact" id="sg-workshop-home" type="button">Home</button>
          </div>
        </div>

        <div class="sg-editor-sticky">
          <div class="sg-preview-dock" id="sg-preview-dock">
            <div class="sg-preview-heading">
              <span>Preview canvas</span>
              <span id="sg-preview-format">16:9 · Landscape</span>
            </div>
            <div class="sg-preview-frame" id="sg-preview-frame">
              <div class="sg-empty-preview" id="sg-empty-preview">
                <b>No scenes loaded yet</b>
                <small>Load the demo scenes or paste AI scene code below to start animating.</small>
                <button class="sg-primary sg-empty-demo" id="sg-empty-demo-btn" type="button">Load demo scenes</button>
              </div>
            </div>
            <div class="sg-transport">
              <div class="sg-transport-left" id="sg-transport-left"></div>
              <div class="sg-transport-right" id="sg-transport-right">
                <button id="sg-skip-back" type="button" aria-label="Back five seconds">-5s</button>
                <button id="sg-skip-forward" type="button" aria-label="Forward five seconds">+5s</button>
                <button id="sg-fullscreen" type="button" aria-label="Full screen preview">Full</button>
                <button id="sg-orientation" type="button" aria-label="Toggle video orientation">Ratio</button>
              </div>
            </div>
            <div class="sg-preview-progress" id="sg-progress-slot"></div>
          </div>

          <div class="sg-workspace-tabs" id="sg-workspace-tabs" role="tablist" aria-label="Video editing panels">
            <button class="active" data-panel="scenes" role="tab" aria-selected="true">Scenes</button>
            <button data-panel="audio" role="tab" aria-selected="false">Audio</button>
            <button data-panel="script" role="tab" aria-selected="false">Script</button>
            <button data-panel="characters" role="tab" aria-selected="false">Cast</button>
            <button data-panel="text" role="tab" aria-selected="false">Text</button>
            <button data-panel="code" role="tab" aria-selected="false">Code</button>
            <button data-panel="effects" role="tab" aria-selected="false">Effects</button>
            <button data-panel="settings" role="tab" aria-selected="false">Settings</button>
            <button data-panel="objects" role="tab" aria-selected="false">Objects</button>
          </div>
        </div>

        <div class="sg-workspace-body">
          <div class="sg-panel-caption">
            <h2 id="sg-panel-title">Scenes</h2>
            <span id="sg-panel-hint">Paste scene code or load the built-in demo to preview.</span>
          </div>
          <div class="sg-tab-panel active" id="sg-panel-scenes"></div>
          <div class="sg-tab-panel" id="sg-panel-audio"></div>
          <div class="sg-tab-panel" id="sg-panel-script"></div>
          <div class="sg-tab-panel" id="sg-panel-characters"></div>
          <div class="sg-tab-panel" id="sg-panel-text"></div>
          <div class="sg-tab-panel" id="sg-panel-code"></div>
          <div class="sg-tab-panel" id="sg-panel-effects"></div>
          <div class="sg-tab-panel" id="sg-panel-settings"></div>
          <div class="sg-tab-panel" id="sg-panel-objects"></div>
        </div>
      </section>
    `);

    document.body.insertBefore(shell, main);

    const featureGrid = $('sg-feature-grid');
    toolList.forEach((tool, index) => {
      const card = node('article', { class:'sg-feature-card', role:'button', tabindex:'0', 'data-tool': tool.id });
      card.innerHTML =
        '<div class="sg-feature-top">' +
          '<span class="sg-feature-icon">' + (iconSvg[tool.id] || '') + '</span>' +
          '<span class="sg-feature-number">' + String(index + 1).padStart(2, '0') + '</span>' +
        '</div>' +
        '<h3>' + tool.title + '</h3>' +
        '<p>' + tool.desc + '</p>' +
        '<button class="sg-feature-cta" type="button" data-tool="' + tool.id + '">Open studio</button>';
      featureGrid.appendChild(card);
    });

    const headerActions = $('sg-header-actions');
    move('heart', headerActions); move('more', headerActions); move('menu', headerActions);
    move('create', $('sg-create-slot'));
    move('play', $('sg-panel-scenes'));

    const linesImporter = node('div', {class:'sg-lines-import'}, '<div><b>Import text lines</b><p>Paste lines returned by your AI assistant, one screen per line.</p></div><label for="sg-lines-reply">Lines<textarea id="sg-lines-reply" rows="5" placeholder="First screen line&#10;Second screen line"></textarea></label><button class="sg-primary" id="sg-lines-convert" type="button">Convert to scenes</button><p class="sg-inline-status" id="sg-lines-status" role="status">Each line becomes one editable scene.</p>');
    $('sg-panel-scenes').prepend(linesImporter);

    move('cast', $('sg-panel-characters'));
    move('kinetic', $('sg-panel-text'));
    move('text', $('sg-panel-text'));
    move('code', $('sg-panel-code'));
    move('effects', $('sg-panel-effects'));

    const canvasWrap = $('cv') && $('cv').parentElement;
    if (canvasWrap) { $('sg-preview-frame').appendChild(canvasWrap); canvasWrap.classList.add('sg-canvas-wrap'); }
    ['pp','pause','restart','prev','next','rec','info'].forEach(id => move(id, $('sg-transport-left')));
    move('bar', $('sg-progress-slot'));

    const voiceLabel = $('voice') ? $('voice').closest('label') : null;
    if (voiceLabel) $('sg-panel-audio').appendChild(voiceLabel);
    const soundToggle = $('snd') ? $('snd').closest('label') : null;
    if (soundToggle) $('sg-panel-audio').appendChild(soundToggle);
    $('sg-panel-audio').appendChild(node('div', {class:'sg-audio-note'}, '<b>Voiceover and audio</b><p>Upload an MP3 or WAV track to sync scene timings automatically during preview and export.</p><p class="sg-inline-status" id="sg-audio-status">No audio track selected.</p>'));

    $('sg-panel-script').innerHTML = '<div class="sg-script-builder"><div class="sg-panel-intro"><b>Write a line-by-line script</b><p>Each line becomes one editable scene caption with a matching character pose.</p></div><label for="sg-script-text">Script lines<textarea id="sg-script-text" rows="7" placeholder="A curious character enters the room.&#10;Something unexpected catches their eye.&#10;They celebrate a big discovery."></textarea></label><div class="sg-script-controls"><label for="sg-script-duration">Seconds per scene<input id="sg-script-duration" type="number" min="1" max="30" value="4"></label><label for="sg-script-mood">Expression<select id="sg-script-mood"><option value="happy">Happy</option><option value="neutral">Neutral</option><option value="surprised">Surprised</option><option value="thinking">Thinking</option></select></label></div><button class="sg-primary" id="sg-script-load" type="button">Create scenes from script</button><p class="sg-inline-status" id="sg-script-status" role="status">Your script stays saved in this browser.</p></div>';

    const settingsPanel = $('sg-panel-settings');
    settingsPanel.appendChild(node('div', {class:'sg-settings-intro'}, '<b>Project settings</b><p>Adjust video aspect ratio, 3D rendering mode, and global overrides.</p>'));
    const realismDetails = $('split') && $('split').closest('details');
    if (realismDetails) settingsPanel.appendChild(realismDetails);
    ['shape','three','tryprop','tryact','place'].forEach(id => {
      const el = $(id); if (!el) return;
      const wrapper = el.closest('label') || el.closest('details') || el.parentElement;
      if (wrapper && !settingsPanel.contains(wrapper)) settingsPanel.appendChild(wrapper);
    });
    const help = $('help'); if (help) settingsPanel.appendChild(help);

    if ($('prev')) $('prev').textContent = 'Prev';
    if ($('next')) $('next').textContent = 'Next';
    ['pp','pause','restart','prev','next','rec'].forEach(id => {
      const el = $(id); if (el) { el.classList.add('sg-transport-control'); el.setAttribute('type','button'); }
    });
    if ($('rec')) $('rec').classList.add('sg-record-button');

    main.classList.add('sg-legacy-source');
    main.setAttribute('aria-hidden','true');
    document.querySelectorAll('#play .row').forEach(row => { if (!row.querySelector('button,input,select,textarea')) row.remove(); });

    bindShell();
    const sceneList = $('list');
    if (sceneList && window.MutationObserver) {
      const previewObserver = new MutationObserver(() => {
        const hasScenes = sceneList.children.length > 0;
        $('sg-empty-preview').hidden = hasScenes;
      });
      previewObserver.observe(sceneList, {childList:true});
      $('sg-empty-preview').hidden = sceneList.children.length > 0;
    }

    renderSelectedTool(selectedTool);
    selectPanel('scenes');
    if (window.StickGenObjectEngine) window.StickGenObjectEngine.mount($('sg-panel-objects'));
    showPage('landing');

    // Keep splash permanently dismissed for instant load
    const splash = $('splash');
    if (splash) splash.classList.add('gone');

    startHeroShowcase();
  }

  function bindShell() {
    $('sg-brand').addEventListener('click', () => showPage('landing'));
    $('sg-top-start').addEventListener('click', () => openWorkshop());
    $('sg-start').addEventListener('click', () => openPrompt(toolList[0]));
    $('sg-bottom-start').addEventListener('click', () => {
      if ($('demo')) $('demo').click();
      openWorkshop();
    });
    $('sg-demo-jump').addEventListener('click', () => {
      if ($('demo')) $('demo').click();
      openWorkshop();
    });
    $('sg-empty-demo-btn').addEventListener('click', () => {
      if ($('demo')) $('demo').click();
    });

    // Topbar navigation links
    document.querySelectorAll('.sg-topnav [data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.nav;
        if (target === 'tools') { showPage('landing'); window.setTimeout(() => $('sg-tools')?.scrollIntoView({behavior:'smooth'}), 30); }
        else if (target === 'prompt') openPrompt(selectedTool);
        else if (target === 'workshop') openWorkshop();
        else if (target === 'cast') { openWorkshop(); selectPanel('characters'); }
        else if (target === 'text') { openWorkshop(); selectPanel('text'); }
      });
    });

    // Hero live stage action switches
    document.querySelectorAll('[data-hero-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-hero-action]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        heroAction = btn.dataset.heroAction;
        heroChar = btn.dataset.heroChar || 'stickman';
        heroBg = btn.dataset.heroBg || 'home';
      });
    });

    $('sg-prompt-back').addEventListener('click', () => showPage('landing'));
    $('sg-workshop-back').addEventListener('click', () => showPage('prompt'));
    $('sg-workshop-home').addEventListener('click', () => showPage('landing'));
    $('sg-skip-workshop').addEventListener('click', () => openWorkshop());

    $('sg-feature-grid').addEventListener('click', event => {
      const target = event.target.closest('[data-tool]');
      if (!target) return;
      const tool = toolList.find(item => item.id === target.dataset.tool);
      if (!tool) return;
      if (tool.id === 'cast') { selectedTool = tool; renderSelectedTool(tool); openWorkshop(); selectPanel('characters'); return; }
      if (tool.id === 'effects') { selectedTool = tool; renderSelectedTool(tool); openWorkshop(); selectPanel('effects'); return; }
      if (tool.id === 'textvideo') { selectedTool = tool; renderSelectedTool(tool); openWorkshop(); selectPanel('text'); return; }
      if (tool.id === 'code') { selectedTool = tool; renderSelectedTool(tool); openWorkshop(); selectPanel('code'); return; }
      openPrompt(tool);
    });

    $('sg-feature-grid').addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('[data-tool]');
      if (card) { event.preventDefault(); card.click(); }
    });

    $('sg-workspace-tabs').addEventListener('click', event => {
      const tab = event.target.closest('[data-panel]');
      if (tab) selectPanel(tab.dataset.panel);
    });
    if ($('gen')) $('gen').onclick = generateToolPrompt;
    $('idea').addEventListener('input', () => { $('out').value = ''; $('sg-open-workshop').disabled = true; });
    $('sg-open-workshop').addEventListener('click', openWorkshop);
    $('sg-script-load').addEventListener('click', createScenesFromScript);
    $('sg-lines-convert').addEventListener('click', importPlainTextScenes);

    $('voice').addEventListener('change', event => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (window.StickGenPlayer && window.StickGenPlayer.setAudioFile) {
        window.StickGenPlayer.setAudioFile(file);
        if ($('sg-audio-status')) $('sg-audio-status').textContent = file.name + ' · Ready to preview';
      } else if ($('info')) $('info').textContent = 'Audio upload is not ready. Reload the page and try again.';
    });

    $('sg-skip-back').addEventListener('click', () => {
      const player = window.StickGenPlayer;
      if (player) player.seek(Math.max(0, player.getTime() - 5));
    });
    $('sg-skip-forward').addEventListener('click', () => {
      const player = window.StickGenPlayer;
      if (player) player.seek(Math.min(player.getDuration(), player.getTime() + 5));
    });
    $('sg-fullscreen').addEventListener('click', toggleFullscreen);
    $('sg-orientation').addEventListener('click', toggleOrientation);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { $('sg-preview-frame').classList.remove('sg-preview-fullscreen'); $('menu').classList.remove('open'); }
    });
    window.openPlayer = function(name, is3d) {
      $('sg-workshop-title').textContent = (is3d ? '3D Stickman' : name || selectedTool.title) + ' Workshop';
      showPage('workshop'); selectPanel('scenes');
      if (is3d) $('three').checked = true;
    };
  }

  function showPage(page) {
    document.querySelectorAll('.sg-page').forEach(el => el.classList.toggle('sg-page-active', el.id === (page === 'prompt' ? 'sg-prompt-page' : page === 'workshop' ? 'sg-workshop' : 'sg-landing')));
    document.body.dataset.sgPage = page;
    document.querySelectorAll('.sg-topnav [data-nav]').forEach(btn => {
      btn.classList.toggle('active', (page === 'landing' && btn.dataset.nav === 'tools') || btn.dataset.nav === page);
    });
    window.scrollTo({top:0,behavior:'smooth'});
  }

  function openPrompt(tool) {
    selectedTool = tool;
    renderSelectedTool(tool);
    $('idea').value = tool.sample || '';
    $('out').value = '';
    $('prompt-status').textContent = 'Review the idea and generate a prompt for your AI assistant.';
    $('sg-open-workshop').disabled = true;
    $('three').checked = tool.id === '3d';
    if (tool.id === '3d') { $('char').value = 'stickman'; $('style').value = 'Slow and Calm'; }
    else if (tool.id === 'cast') { $('char').value = 'human_man'; $('mood').value = 'Serious'; }
    else if (tool.id === 'textvideo') { $('format').value = '9:16'; $('dur').value = '30'; }
    else if (tool.id === '2d') { $('char').value = 'stickman'; $('style').value = 'Fast-paced'; }
    $('shape').value = $('format').value;
    if (window.StickGenSetOrientation) window.StickGenSetOrientation($('format').value === '9:16');
    showPage('prompt');
  }

  function renderSelectedTool(tool) {
    $('sg-prompt-title').textContent = 'Prompt for ' + tool.title;
    $('sg-prompt-description').textContent = tool.desc;
    $('sg-picked-icon').innerHTML = iconSvg[tool.id] || '';
    $('sg-picked-name').textContent = tool.title;
    $('sg-workshop-title').textContent = tool.title + ' Workshop';
    $('sg-panel-title').textContent = 'Scenes';
    const linesImporter = document.querySelector('.sg-lines-import');
    if (linesImporter) linesImporter.hidden = tool.kind !== 'lines';
  }

  function generateToolPrompt() {
    const idea = $('idea').value.trim();
    if (!idea) { $('prompt-status').textContent = 'Add an idea before generating your prompt.'; $('idea').focus(); return; }
    const provider = $('sg-ai-provider').value;
    const title = $('title').value.trim() || 'Choose a clear, memorable title';
    const audience = $('audience').value.trim() || 'General audience';
    const mood = $('mood').value, style = $('style').value, character = $('char').value;
    const format = $('format').value, duration = $('dur').value;
    const physics = $('sg-physics-level')?.value || 'grounded';
    const movement = $('sg-motion-level')?.value || 'detailed';
    const continuity = $('sg-continuity')?.checked !== false;
    const common = 'Keep the result original and easy to edit. Avoid copyrighted characters, logos, lyrics or copied scripts.';

    let prompt;
    if (selectedTool.kind === 'scenes') {
      prompt = 'You are a professional animation director creating a scene plan for StickGen Studio.\\nAI assistant: ' + provider + '.\\nTool: ' + selectedTool.title + '.\\nIdea: ' + idea + '.\\nTitle: ' + title + '. Audience: ' + audience + '.\\nMood: ' + mood + '. Style: ' + style + '. Main character: ' + character + '.\\nFormat: ' + format + '. Duration: ' + duration + 's. Physics: ' + physics + '. Movement: ' + movement + '. Continuity: ' + (continuity ? 'strict' : 'flexible') + '.\\n\\nReturn ONLY JavaScript code in this exact format:\\nconst scenes = [\\n  { "duration": 4, "caption": "Short caption", "character": "' + character + '", "action": "talking", "expression": "neutral", "background": "street", "prop": "none", "animalType": "none", "camera": "static", "traffic": "light" }\\n];\\n\\nCreate 4 to 12 scenes totalling ' + duration + ' seconds. Captions 12 words max. Characters: stickman, human_man, human_woman, boy, robot, goat. Actions: idle, talking, walking, pointing, thinking, surprised, happy, sad, angry, waving, sitting, running, fall. Expressions: neutral, happy, sad, angry, surprised, thinking. Camera: static, zoom_in, zoom_out, shake. Traffic (for street scenes): none, light, heavy. ' + common;
    } else if (selectedTool.kind === 'lines') {
      prompt = 'Write 6 to 10 short video script lines for StickGen Studio.\\nIdea: ' + idea + '. Mood: ' + mood + '. Audience: ' + audience + '. Format: ' + format + '.\\n4 to 10 words per line. Return ONLY the lines, one per line. ' + common;
    } else if (selectedTool.kind === 'html') {
      prompt = 'Build one complete, self-contained HTML animation document with embedded CSS and JS for StickGen Studio.\\nIdea: ' + idea + '. Mood: ' + mood + '. Target length: ' + duration + ' seconds. Format: ' + format + '.\\nNo build tools or remote assets. Include play, pause, and restart controls. ' + common;
    } else {
      prompt = 'Design an original mobile-first HTML/CSS/vanilla JS micro-interaction for StickGen Studio.\\nIdea: ' + idea + '. Mood: ' + mood + '. ' + common;
    }
    $('out').value = prompt;
    $('prompt-status').textContent = 'Prompt ready for ' + provider + '. Copy it, run it, then return with your scenes.';
    $('sg-open-workshop').disabled = false;
    $('out').focus();
  }

  function openWorkshop() {
    showPage('workshop');
    selectPanel('scenes');
  }

  function selectPanel(panel) {
    document.querySelectorAll('.sg-tab-panel').forEach(el => el.classList.toggle('active', el.id === 'sg-panel-' + panel));
    document.querySelectorAll('#sg-workspace-tabs [data-panel]').forEach(button => {
      const active = button.dataset.panel === panel;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
    const titles = {
      scenes:['Scenes','Paste AI-generated scenes or load the demo to animate.'],
      audio:['Audio','Upload a voiceover or toggle synthesized sound effects.'],
      script:['Script','Write a short script and turn every line into an editable scene.'],
      characters:['Cast Studio','Customize characters, pose joints, and direct a podcast or crowd.'],
      text:['Text to Video','Create kinetic typography reels with themes and an articulated presenter.'],
      code:['Code to Video','Write or upload self-contained HTML animation code.'],
      effects:['Effects Playground','Preview tactile micro-interactions and motion patterns.'],
      settings:['Settings','Switch aspect ratio, 3D rendering mode, and realism systems.'],
      objects:['Objects','Add, layer, position, and animate reusable props.'],
      export:['Export','Record and download video from the active studio.']
    };
    const info = titles[panel] || titles.scenes;
    $('sg-panel-title').textContent = info[0];
    $('sg-panel-hint').textContent = info[1];
    const legacy = { scenes:['play'], audio:['play'], script:['play'], characters:['cast'], text:['kinetic','text'], code:['code'], effects:['effects'], settings:['help'], objects:[] };
    ['play','cast','kinetic','text','code','effects','help'].forEach(id => {
      const section = $(id);
      if (section) section.classList.toggle('on', (legacy[panel] || []).includes(id));
    });
  }

  function importPlainTextScenes() {
    const lines = $('sg-lines-reply').value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (!lines.length) { $('sg-lines-status').textContent = 'Paste at least one line first.'; $('sg-lines-reply').focus(); return; }
    const rows = lines.map(caption => ({duration:3,caption,character:'stickman',action:'idle',expression:'neutral',background:'black',prop:'none',camera:'static',textOnly:true,style:0}));
    $('paste').value = JSON.stringify(rows, null, 2);
    $('load').click();
    $('sg-lines-status').textContent = lines.length + ' lines converted into editable scenes.';
  }

  function createScenesFromScript() {
    const lines = $('sg-script-text').value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (!lines.length) { $('sg-script-status').textContent = 'Write at least one line first.'; $('sg-script-text').focus(); return; }
    const duration = Math.max(1, Math.min(30, Number($('sg-script-duration').value) || 4));
    const mood = $('sg-script-mood').value;
    const rows = lines.map((caption, i) => ({
      duration, caption,
      character: i % 3 === 1 ? 'human_woman' : 'stickman',
      action: ['waving','talking','pointing','happy'][i % 4],
      expression: mood,
      background: ['home','school','office','street'][i % 4],
      prop: 'none', camera: 'zoom_in'
    }));
    $('paste').value = JSON.stringify(rows, null, 2);
    selectPanel('scenes');
    $('load').click();
    $('msg').textContent = 'Your script is loaded as editable scenes.';
  }

  async function toggleFullscreen() {
    const frame = $('sg-preview-frame');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (frame.requestFullscreen) await frame.requestFullscreen();
      else frame.classList.toggle('sg-preview-fullscreen');
    } catch (error) { frame.classList.toggle('sg-preview-fullscreen'); }
  }

  function toggleOrientation() {
    const frame = $('sg-preview-frame');
    const portrait = !frame.classList.contains('portrait');
    frame.classList.toggle('portrait', portrait);
    $('sg-preview-format').textContent = portrait ? '9:16 · Portrait' : '16:9 · Landscape';
    $('sg-orientation').classList.toggle('selected', portrait);
    const shape = $('shape');
    if (shape) {
      const opt = [...shape.options].find(item => item.textContent.trim().startsWith(portrait ? '9:16' : '16:9'));
      if (opt) shape.value = opt.value;
    }
    if (window.StickGenSetOrientation) window.StickGenSetOrientation(portrait);
  }

  function installPlayerBridge() {
    if (window.StickGenPlayer || typeof window.seek !== 'function') return;
    window.StickGenPlayer = {
      seek: seconds => window.seek(seconds),
      getTime: () => window.StickGenGetTime ? window.StickGenGetTime() : 0,
      getDuration: () => window.StickGenGetDuration ? window.StickGenGetDuration() : 0,
      setAudioFile: file => {
        if (!file || !window.StickGenSetAudio) return;
        const url = URL.createObjectURL(file);
        if (window.__stickgenAudioUrl) URL.revokeObjectURL(window.__stickgenAudioUrl);
        window.__stickgenAudioUrl = url;
        const audio = new Audio(url);
        audio.preload = 'metadata';
        audio.addEventListener('loadedmetadata', () => {
          if ($('info')) $('info').textContent = 'Audio loaded · ' + audio.duration.toFixed(1) + 's';
        }, {once:true});
        audio.addEventListener('error', () => {
          if ($('info')) $('info').textContent = 'Could not open this audio file. Try MP3 or WAV.';
        }, {once:true});
        window.StickGenSetAudio(audio);
      }
    };
  }

  function start() {
    buildShell();
    installPlayerBridge();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
