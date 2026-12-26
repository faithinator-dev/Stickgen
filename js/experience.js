(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const toolList = [
    { id:'story', icon:'✦', title:'AI Story Animation', desc:'Turn one idea into a complete animated story with scenes, characters and camera direction.', kind:'scenes', sample:'A shy boy finds a lost puppy and tries to return it home.' },
    { id:'2d', icon:'✎', title:'2D Animation', desc:'Build expressive, scene-by-scene stickman stories and simple cartoons.', kind:'scenes', sample:'A funny short story about a student who forgot an important assignment.' },
    { id:'3d', icon:'◇', title:'3D Stickman Studio', desc:'Create 3D characters, environments, props and cinematic camera movements.', kind:'scenes', sample:'A young explorer discovers a hidden village in the mountains.' },
    { id:'textvideo', icon:'T', title:'Text to Video', desc:'Turn short lines into kinetic typography, quote reels and social videos.', kind:'lines', sample:'The best time to start is now.' },
    { id:'code', icon:'⌘', title:'Text / Code to Video', desc:'Ask an AI to create an HTML animation, then preview it in the code workspace.', kind:'html', sample:'A glowing animated title reveal for a creative studio.' },
    { id:'cast', icon:'◉', title:'Cast & Podcast', desc:'Direct multiple characters, stage conversations and build a podcast scene.', kind:'scenes', sample:'Two friends discuss how to stay consistent while learning to code.' },
    { id:'quick', icon:'▤', title:'Quick Text & Quotes', desc:'Make clean text videos for announcements, quotes and short messages.', kind:'lines', sample:'Small steps. Real progress. Keep going.' },
    { id:'business', icon:'↗', title:'Business & Education', desc:'Create short adverts, explainers, lessons and product stories.', kind:'scenes', sample:'A simple explainer showing how a small shop serves its customers.' },
    { id:'greetings', icon:'✿', title:'Birthday & Greetings', desc:'Make personal celebration videos and warm greeting animations.', kind:'scenes', sample:'A joyful birthday greeting for a close friend.' },
    { id:'effects', icon:'✧', title:'Effects Playground', desc:'Explore tactile interactions, motion effects and visual details for your projects.', kind:'effects', sample:'A polished interactive liquid button effect with spring motion.' }
  ];
  let selectedTool = toolList[0];
  let shellReady = false;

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

  function buildShell() {
    if (shellReady || !$('home') || !$('create') || !$('play')) return;
    shellReady = true;
    const main = document.querySelector('main');
    const shell = node('div', { id:'sg-app' }, `
      <header class="sg-topbar">
        <button class="sg-brand" id="sg-brand" type="button" aria-label="Go to StickGen home">
          <img src="assets/stickgen-mark.svg" alt=""><span>StickGen<span class="sg-brand-dot">.</span></span>
        </button>
        <div class="sg-topbar-right"><span class="sg-status"><i></i> Creative studio</span><div id="sg-header-actions"></div></div>
      </header>
      <section class="sg-page sg-page-active" id="sg-landing" aria-label="StickGen landing page">
        <div class="sg-hero">
          <div class="sg-hero-copy">
            <span class="sg-kicker"><i></i> YOUR IDEAS, IN MOTION</span>
            <h1>Make stories move.<br><em>Make ideas visible.</em></h1>
            <p>Build animated stories, text videos and visual experiences with a simple AI-assisted workflow. Start with a prompt, then finish your video in one creative workspace.</p>
            <div class="sg-hero-actions"><button class="sg-primary" id="sg-start">Start creating <span>↗</span></button><button class="sg-quiet" id="sg-explore">Explore the studio</button></div>
            <div class="sg-proof"><span>01 <b>Choose a tool</b></span><span>02 <b>Generate a prompt</b></span><span>03 <b>Edit your video</b></span></div>
          </div>
          <div class="sg-hero-art" aria-label="Animated preview illustration">
            <div class="sg-art-glow"></div><div class="sg-art-window">
              <div class="sg-art-window-top"><span></span><span></span><span></span><small>STICKGEN / PREVIEW</small></div>
              <div class="sg-art-canvas"><div class="sg-art-sun"></div><div class="sg-art-cloud sg-cloud-one"></div><div class="sg-art-cloud sg-cloud-two"></div><div class="sg-art-hill sg-hill-back"></div><div class="sg-art-hill sg-hill-front"></div><div class="sg-art-person"><i></i><b></b><span></span><em></em></div><div class="sg-art-caption">A NEW STORY<br><strong>BEGINS HERE.</strong></div><div class="sg-art-play">▶</div></div>
              <div class="sg-art-timeline"><i></i><i></i><i></i><i></i><i></i><b></b></div>
            </div>
            <div class="sg-float-card sg-float-prompt"><span>✦</span><div><b>Prompt ready</b><small>Scene direction generated</small></div></div>
            <div class="sg-float-card sg-float-audio"><span>♫</span><div><b>Audio added</b><small>Voiceover synced</small></div></div>
          </div>
        </div>
        <div class="sg-section-head" id="sg-tools"><div><span class="sg-kicker">THE CREATIVE TOOLKIT</span><h2>One studio. Different ways to create.</h2><p>Pick what you want to make. Every tool starts with a prompt designed for that specific task.</p></div><span class="sg-count">8 CREATIVE STUDIOS</span></div>
        <div class="sg-feature-grid" id="sg-feature-grid"></div>
        <div class="sg-how"><div class="sg-how-title"><span class="sg-kicker">A SIMPLE WORKFLOW</span><h2>From first idea to final frame.</h2><p>No complicated setup. Your prompt and editing tools stay connected in one place.</p></div><div class="sg-steps">
          <article><b>01</b><span>✦</span><h3>Choose your format</h3><p>Pick animation, text video, code, podcast or another creative tool.</p></article>
          <article><b>02</b><span>⌘</span><h3>Generate your AI prompt</h3><p>Get instructions tailored for Gemini or another AI assistant.</p></article>
          <article><b>03</b><span>▤</span><h3>Build in the workshop</h3><p>Bring back the result, add sound, edit scenes and preview your video.</p></article>
        </div></div>
        <div class="sg-final-cta"><div><span class="sg-kicker">READY WHEN YOU ARE</span><h2>Your next idea deserves a video.</h2><p>Choose a tool and start creating in the StickGen workshop.</p></div><button class="sg-primary" id="sg-bottom-start">Try StickGen <span>↗</span></button></div>
        <footer class="sg-footer"><span>© StickGen Studio</span><span>Make it move.</span></footer>
      </section>
      <section class="sg-page" id="sg-prompt-page" aria-label="AI prompt builder">
        <div class="sg-subhead"><button class="sg-back" id="sg-prompt-back" type="button">← <span>All tools</span></button><div class="sg-subhead-copy"><span class="sg-kicker">STEP 02 / PROMPT BUILDER</span><h1 id="sg-prompt-title">Create your AI prompt</h1><p id="sg-prompt-description">Tell your AI assistant what you want to create.</p></div><span class="sg-step-pill">PROMPT <b>02</b> / 03</span></div>
        <div class="sg-prompt-layout"><aside class="sg-prompt-aside"><div class="sg-picked-tool"><span id="sg-picked-icon">✦</span><div><small>SELECTED WORKSPACE</small><b id="sg-picked-name">AI Story Animation</b></div></div><div class="sg-aside-tip"><span>✦</span><b>How this works</b><p>StickGen prepares a detailed instruction for your chosen tool. Copy it into Gemini, ChatGPT or another AI assistant. Bring the generated scenes or code back here to edit.</p></div><ol class="sg-step-list"><li class="done"><b>01</b> Choose a tool</li><li class="current"><b>02</b> Generate a prompt</li><li><b>03</b> Edit your video</li></ol></aside>
          <div class="sg-prompt-main"><div class="sg-ai-row"><label for="sg-ai-provider">AI assistant</label><select id="sg-ai-provider"><option>Google Gemini</option><option>ChatGPT</option><option>Claude</option><option>Other AI assistant</option></select></div><div class="sg-motion-controls" id="sg-motion-controls">
  <div><label for="sg-physics-level">Physics control</label><select id="sg-physics-level"><option value="grounded">Grounded / believable</option><option value="cinematic">Cinematic but believable</option><option value="stylized">Stylized cartoon physics</option></select></div>
  <div><label for="sg-motion-level">Movement detail</label><select id="sg-motion-level"><option value="detailed">Detailed natural movement</option><option value="subtle">Subtle movement</option><option value="energetic">Energetic movement</option></select></div>
  <label class="sg-motion-check"><input type="checkbox" id="sg-continuity" checked> Keep characters, objects and locations consistent between scenes</label>
</div><div id="sg-create-slot"></div><div class="sg-prompt-footer"><p>Good prompts give your AI clear instructions, a format and a result to return.</p><button class="sg-primary" id="sg-open-workshop" disabled>Continue to workshop <span>→</span></button></div></div>
        </div>
      </section>
      <section class="sg-page" id="sg-workshop" aria-label="Video editing workshop">
        <div class="sg-workshop-head"><button class="sg-back" id="sg-workshop-back" type="button">← <span>Prompt</span></button><div><span class="sg-kicker">STEP 03 / EDITING WORKSHOP</span><h1 id="sg-workshop-title">Video workshop</h1></div><div class="sg-workshop-actions"><span class="sg-save-state"><i></i> Local project</span><button class="sg-icon-btn" id="sg-workshop-home" type="button" aria-label="Back to tools">⌂</button></div></div>
        <div class="sg-editor-sticky"><div class="sg-preview-dock" id="sg-preview-dock"><div class="sg-preview-heading"><span><i></i> LIVE PREVIEW</span><span id="sg-preview-format">16:9 · LANDSCAPE</span></div>
          <div class="sg-preview-frame" id="sg-preview-frame"><div class="sg-empty-preview" id="sg-empty-preview"><span>▶</span><b>Your video preview</b><small>Load your AI scenes to see your animation here.</small></div></div>
          <div class="sg-transport"><div class="sg-transport-left" id="sg-transport-left"></div><div class="sg-transport-right" id="sg-transport-right"><button id="sg-skip-back" type="button" aria-label="Back five seconds">−5s</button><button id="sg-skip-forward" type="button" aria-label="Forward five seconds">+5s</button><button id="sg-fullscreen" type="button" aria-label="Full screen preview">⛶</button><button id="sg-orientation" type="button" aria-label="Toggle video orientation">▯</button></div></div>
          <div class="sg-preview-progress" id="sg-progress-slot"></div></div>
          <div class="sg-workspace-tabs" id="sg-workspace-tabs" role="tablist" aria-label="Video editing panels">
            <button class="active" data-panel="scenes" role="tab" aria-selected="true"><span>▤</span>Scenes</button><button data-panel="audio" role="tab" aria-selected="false"><span>♫</span>Audio</button><button data-panel="script" role="tab" aria-selected="false"><span>✎</span>Script</button><button data-panel="characters" role="tab" aria-selected="false"><span>◉</span>Cast</button><button data-panel="text" role="tab" aria-selected="false"><span>T</span>Text</button><button data-panel="code" role="tab" aria-selected="false"><span>⌘</span>Code</button><button data-panel="effects" role="tab" aria-selected="false"><span>✧</span>Effects</button><button data-panel="settings" role="tab" aria-selected="false"><span>⚙</span>Settings</button><button data-panel="objects" role="tab" aria-selected="false"><span>◈</span>Objects</button>
          </div></div>
        <div class="sg-workspace-body"><div class="sg-panel-caption"><div><span class="sg-kicker" id="sg-panel-kicker">BUILD YOUR STORY</span><h2 id="sg-panel-title">Scenes</h2></div><span id="sg-panel-hint">Paste your AI-generated scenes below.</span></div>
          <div class="sg-tab-panel active" id="sg-panel-scenes"></div><div class="sg-tab-panel" id="sg-panel-audio"></div><div class="sg-tab-panel" id="sg-panel-script"></div><div class="sg-tab-panel" id="sg-panel-characters"></div><div class="sg-tab-panel" id="sg-panel-text"></div><div class="sg-tab-panel" id="sg-panel-code"></div><div class="sg-tab-panel" id="sg-panel-effects"></div><div class="sg-tab-panel" id="sg-panel-settings"></div><div class="sg-tab-panel" id="sg-panel-objects"></div>
        </div>
      </section>
    `);

    document.body.insertBefore(shell, main);
    const featureGrid = $('sg-feature-grid');
    toolList.forEach((tool, index) => {
      const card = node('article', { class:'sg-feature-card' + (index === 0 ? ' sg-feature-featured' : '') });
      card.innerHTML = '<div class="sg-feature-icon">' + tool.icon + '</div><span class="sg-feature-number">' + String(index + 1).padStart(2,'0') + '</span><h3>' + tool.title + '</h3><p>' + tool.desc + '</p><button class="sg-feature-cta" type="button" data-tool="' + tool.id + '">Try this <span>↗</span></button>';
      featureGrid.appendChild(card);
    });

    const headerActions = $('sg-header-actions');
    move('heart', headerActions); move('more', headerActions); move('menu', headerActions);
    move('create', $('sg-create-slot'));
    move('play', $('sg-panel-scenes'));
    const linesImporter = node('div', {class:'sg-lines-import'}, '<div><b>AI text result</b><p>For Text-to-Video and quote tools, paste the lines returned by your AI assistant here.</p></div><label for="sg-lines-reply">Paste text, one screen per line<textarea id="sg-lines-reply" rows="5" placeholder="Your first line appears here.&#10;Your next line appears here."></textarea></label><button class="sg-primary" id="sg-lines-convert" type="button">Turn lines into scenes <span>→</span></button><p class="sg-inline-status" id="sg-lines-status" role="status">Each line becomes one editable scene.</p>');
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
    $('sg-panel-audio').appendChild(node('div', {class:'sg-audio-note'}, '<b>Audio for your video</b><p>Upload a voiceover or music track. The Player uses it during preview and video recording.</p><p class="sg-inline-status" id="sg-audio-status">No audio track selected.</p>'));

    $('sg-panel-script').innerHTML = '<div class="sg-script-builder"><div class="sg-panel-intro"><span>✎</span><div><b>Write a line-by-line script</b><p>One line becomes one scene caption. You can edit each scene after loading it.</p></div></div><label for="sg-script-text">Your script<textarea id="sg-script-text" rows="7" placeholder="A curious character enters the room.&#10;Something strange catches their eye.&#10;The story takes an unexpected turn."></textarea></label><div class="sg-script-controls"><label for="sg-script-duration">Seconds per scene<input id="sg-script-duration" type="number" min="1" max="30" value="4"></label><label for="sg-script-mood">Scene mood<select id="sg-script-mood"><option value="happy">Happy</option><option value="neutral">Neutral</option><option value="surprised">Surprised</option><option value="thinking">Thinking</option></select></label></div><button class="sg-primary" id="sg-script-load" type="button">Create scenes from script <span>→</span></button><p class="sg-inline-status" id="sg-script-status" role="status">Your script stays in this browser.</p></div>';

    const settingsPanel = $('sg-panel-settings');
    settingsPanel.appendChild(node('div', {class:'sg-settings-intro'}, '<b>Project settings</b><p>Adjust the video format, rendering mode and scene defaults.</p>'));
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

    // The original root remains hidden; the initialized feature nodes now live in the new shell.
    main.classList.add('sg-legacy-source'); main.setAttribute('aria-hidden','true');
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

    const splash = $('splash');
    if (splash) { splash.classList.remove('gone'); window.setTimeout(() => splash.classList.add('gone'), 1050); }
  }

  function bindShell() {
    $('sg-brand').addEventListener('click', () => showPage('landing'));
    $('sg-start').addEventListener('click', () => openPrompt(toolList[0]));
    $('sg-bottom-start').addEventListener('click', () => openPrompt(toolList[0]));
    $('sg-explore').addEventListener('click', () => $('sg-tools').scrollIntoView({behavior:'smooth',block:'start'}));
    $('sg-prompt-back').addEventListener('click', () => showPage('landing'));
    $('sg-workshop-back').addEventListener('click', () => showPage('prompt'));
    $('sg-workshop-home').addEventListener('click', () => showPage('landing'));
    $('sg-feature-grid').addEventListener('click', event => {
      const button = event.target.closest('[data-tool]');
      if (!button) return;
      const tool = toolList.find(item => item.id === button.dataset.tool);
      if (tool) openPrompt(tool);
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
    else if (tool.id === 'textvideo' || tool.id === 'quick') { $('format').value = '9:16'; $('dur').value = '30'; }
    else if (tool.id === '2d') { $('char').value = 'stickman'; $('style').value = 'Fast-paced'; }
    $('shape').value = $('format').value;
    if (window.StickGenSetOrientation) window.StickGenSetOrientation($('format').value === '9:16');
    showPage('prompt');
  }

  function renderSelectedTool(tool) {
    $('sg-prompt-title').textContent = 'Build a prompt for ' + tool.title;
    $('sg-prompt-description').textContent = tool.desc;
    $('sg-picked-icon').textContent = tool.icon;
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
    const ideaContext = idea.toLowerCase();
    const vehicleWords = /\b(car|cars|vehicle|vehicles|bus|buses|danfo|keke|tricycle|motorcycle|bike|bicycle|truck|van|taxi|train|airplane|boat|ship|driving|ride|riding|passenger|driver)\b/;
    const animalWords = /\b(animal|animals|dog|dogs|puppy|cat|cats|kitten|horse|horses|goat|goats|cow|cows|sheep|lion|lions|elephant|elephants|monkey|monkeys|bird|birds|chicken|chickens|duck|rabbit|rabbits|snake|fish|pet|pets|wildlife)\b/;
    const hasVehicles = vehicleWords.test(ideaContext);
    const hasAnimals = animalWords.test(ideaContext);
    const common = 'Keep the result original and easy to edit. Avoid copyrighted characters, logos, lyrics or copied scripts. Never invent unsupported action, character, background, prop or camera values.';

    const motionRules = 'PHYSICS AND MOTION DIRECTION: Physics profile = ' + physics + '. Movement detail = ' + movement + '. ' +
      (physics === 'grounded'
        ? 'Use believable gravity, weight, inertia, momentum, friction, balance, contact and collision responses. Objects must not float, pass through surfaces, teleport or change size. Characters must have stable footing and believable centre of mass. A push must cause a proportionate reaction; a landing must absorb impact; moving objects must accelerate and decelerate rather than instantly changing speed.'
        : physics === 'cinematic'
          ? 'Use cinematic anticipation, follow-through and controlled exaggeration, but preserve believable gravity, weight, momentum, balance, collisions and contact with the environment. No floating, clipping, teleporting or weightless motion.'
          : 'Use expressive cartoon squash-and-stretch and readable reactions, while keeping clear cause and effect, consistent gravity, grounded feet and coherent object collisions.') +
      ' MOVEMENT: Plan each action as a readable sequence with preparation, main action and settle/follow-through. Walking and running need alternating steps, planted feet and matching arm swings; turns need body and head rotation; sitting must place the character on a seat; standing must show a stable final pose. Match movement speed to the time available. Do not repeat the same generic walking pose in every scene. Use only supported actions: idle, talking, walking, pointing, thinking, surprised, happy, sad, angry, waving, sitting, running, fall.\\n';
    const continuityRules = continuity
      ? 'CONTINUITY: Keep each character identity, proportions, clothing, colours, props, vehicle design, screen direction, environment and time of day consistent across connected scenes. Track where every character and object is. Do not make objects appear or disappear without an action. Maintain left/right screen position and camera geography between consecutive shots.\\n'
      : 'Continuity may change only when the story clearly moves to a new location or time.\\n';
    const vehicleRules = hasVehicles
      ? 'VEHICLE SCENES (REQUIRED because the idea mentions transport): Show the actual named vehicle as a visible, recognisable prop in every scene where it is present. Use supported prop values such as car, bus, danfo_bus, keke, okada, bicycle, truck, airplane, boat or train. If a character is travelling inside a vehicle, set prop to the matching vehicle and action to sitting; stage the character visibly inside the cabin or passenger area, not standing beside it or floating above it. Show wheels, road contact and direction of travel for road vehicles. Keep the same vehicle present and visually consistent across consecutive travel scenes. A driver must be seated at the controls; passengers must be seated. Do not depict a car journey with no car visible.\\n'
      : 'If the story introduces a vehicle, show the correct vehicle as a visible prop in that scene and keep it consistent while it remains present.\\n';
    const animalRules = hasAnimals
      ? 'ANIMAL CHARACTER RULES (REQUIRED): Every animal named in the story must look like that actual species redesigned as a stick-figure animal. In the scene data set character to stickman and animalType to the exact species name (dog, cat, horse, cow, sheep, goat, lion, elephant, monkey, bird, duck, rabbit, snake or fish). Never put a species name into character. Do NOT turn animals into humans, human stickmen wearing animal ears, mascots, emoji or ordinary people. Preserve species anatomy and silhouette: correct head and muzzle/beak, ears/horns, tail, body posture and animal-specific legs/feet (four-legged animals must be quadrupeds, birds must have wings and beaks, snakes must have long flexible bodies). Keep proportions recognisable and consistent in every shot. Animals move with species-appropriate gait and weight shifts; dogs trot/run on four legs, horses gallop with a coordinated four-beat gait, birds flap and land with wings, etc. If the current StickGen character renderer cannot represent a requested species, do not silently substitute a human; keep the species explicit in the scene description and flag that a species-specific animal rig is needed.\\n'
      : 'If an animal appears, preserve its real species anatomy in a stick-figure design; never humanise it.\\n';

    let prompt;
    if (selectedTool.kind === 'scenes') {
      prompt = 'You are a professional animation director and storyboard artist creating a precise, editable scene plan for StickGen Studio.\\nAI assistant: ' + provider + '.\\nTool: ' + selectedTool.title + '.\\nIdea: ' + idea + '.\\nTitle: ' + title + '. Audience: ' + audience + '.\\nMood: ' + mood + '. Animation style: ' + style + '. Main character: ' + character + '.\\nFormat: ' + format + '. Target duration: ' + duration + ' seconds.\\n\\n' + motionRules + continuityRules + vehicleRules + animalRules + 'STAGING: Every scene must describe a clear action, location, prop and camera choice. Make props match what the character touches or uses. A character cannot hold, sit in, drive or walk through an object that is not present. Use camera changes only when they help the story.\\n\\nReturn ONLY JavaScript code in this exact format:\\nconst scenes = [\\n  { "duration": 4, "caption": "A short caption", "character": "' + character + '", "action": "talking", "expression": "neutral", "background": "street", "prop": "car", "animalType": "none", "camera": "static" }\\n];\\n\\nCreate 4 to 12 scenes whose durations add up to exactly ' + duration + ' seconds. Captions must be 12 words or fewer. Allowed characters: stickman, human_man, human_woman, boy, robot, goat. Allowed actions: idle, talking, walking, pointing, thinking, surprised, happy, sad, angry, waving, sitting, running, fall. Allowed expressions: neutral, happy, sad, angry, surprised, thinking. Allowed animalType values: none, dog, cat, horse, cow, sheep, goat, lion, elephant, monkey, bird, duck, rabbit, snake, fish. Use none for non-animal scenes. Allowed camera values: static, zoom_in, zoom_out, shake. Allowed props include car, bus, danfo_bus, keke, okada, bicycle, truck, airplane, boat and train, plus ordinary story props. Do not use unsupported values. ' + common + '\\nIf you cannot attach a .js file, show the complete code as text.';
    } else if (selectedTool.kind === 'lines') {
      prompt = 'You are a short-form video script writer for StickGen Studio.\\nTool: ' + selectedTool.title + '. Idea: ' + idea + '.\\nMood: ' + mood + '. Audience: ' + audience + '. Format: ' + format + '.\\nWrite 6 to 10 short screens, 4 to 10 words per screen. The first line must hook the viewer; the final line must leave a memorable thought or call to action.\\nReturn ONLY the lines, one screen per line. Do not number them, add markdown or include an explanation. ' + common;
    } else if (selectedTool.kind === 'postcast') {
      prompt = 'You are a professional video post-production editor. Prepare a practical finishing plan for an existing podcast or cast video.\\nProject: ' + idea + '. Audience: ' + audience + '. Mood: ' + mood + '. Target length: ' + duration + ' seconds.\\nReturn an editable post-production checklist with: clip structure, cut and pacing notes, speaker-aware captions, audio cleanup and loudness guidance, intro/outro treatment, lower thirds, safe margins, colour consistency, export format and quality checks. Do not invent footage or claim to edit files. Keep all recommendations actionable for a mobile-friendly editor. Return the plan as clear structured text.';
    } else if (selectedTool.kind === 'html') {
      prompt = 'You are a creative front-end motion designer. Build an original animation for StickGen Studio.\\nIdea: ' + idea + '. Mood: ' + mood + '. Target length: ' + duration + ' seconds. Format: ' + format + '.\\nReturn one complete, self-contained HTML document with CSS and JavaScript embedded. Use Canvas or CSS animation; no build tools, external dependencies, network requests or remote assets. Include play, pause and restart controls. Make it responsive and safe to run inside a sandboxed iframe.\\nReturn ONLY the HTML document, no markdown fences or explanation. ' + common;
    } else {
      prompt = 'You are an interaction designer and front-end engineer. Design an original, polished micro-interaction for StickGen Studio.\\nIdea: ' + idea + '. Mood: ' + mood + '. Target experience: mobile-first, touch-friendly and keyboard accessible.\\nDescribe the interaction states, timing, easing, accessibility behaviour and responsive rules. Then provide self-contained HTML, CSS and vanilla JavaScript. Do not require a framework, external API or network assets. ' + common;
    }
    $('out').value = prompt;
    $('prompt-status').textContent = 'Prompt generated for ' + provider + '. Copy it into ' + provider + ', then bring the result back here.';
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
      scenes:['BUILD YOUR STORY','Scenes','Paste the scenes or code returned by your AI assistant.'],
      audio:['SOUND DESIGN','Audio','Add a voiceover or music track to your video.'],
      script:['STORY & DIALOGUE','Script','Turn a short script into editable scenes.'],
      characters:['CHARACTER DIRECTION','Cast','Create and direct the people in your video.'],
      text:['TEXT & MOTION','Text video','Create animated text or short-form reels.'],
      code:['CODE WORKSPACE','Code to video','Preview a self-contained HTML animation.'],
      effects:['MOTION LIBRARY','Effects','Explore the interaction demos.'],
      settings:['PROJECT CONTROLS','Settings','Choose format and tune the scene renderer.'],
      objects:['OBJECT WORKSHOP','Objects','Add, edit, position, layer and animate reusable scene objects.'],
      export:['FINAL OUTPUT','Export','Record and save the output from this studio.']
    };
    const info = titles[panel] || titles.scenes;
    $('sg-panel-kicker').textContent = info[0];
    $('sg-panel-title').textContent = info[1];
    $('sg-panel-hint').textContent = info[2];
    const legacy = { scenes:['play'], audio:['play'], script:['play'], characters:['cast'], text:['kinetic','text'], code:['code'], effects:['effects'], settings:['help'], objects:[] };
    ['play','cast','kinetic','text','code','effects','help'].forEach(id => {
      const section = $(id);
      if (section) section.classList.toggle('on', (legacy[panel] || []).includes(id));
    });
  }

  function importPlainTextScenes() {
    const lines = $('sg-lines-reply').value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (!lines.length) { $('sg-lines-status').textContent = 'Paste at least one line from your AI assistant.'; $('sg-lines-reply').focus(); return; }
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
    const rows = lines.map(caption => ({duration:duration,caption:caption,character:'stickman',action:'talking',expression:mood,background:'white',prop:'none',camera:'static'}));
    $('paste').value = JSON.stringify(rows, null, 2);
    selectPanel('scenes');
    $('load').click();
    $('msg').textContent = 'Your script is now loaded as editable scenes.';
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
    $('sg-preview-format').textContent = portrait ? '9:16 · PORTRAIT' : '16:9 · LANDSCAPE';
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
          if ($('info')) $('info').textContent = 'Audio loaded · ' + audio.duration.toFixed(1) + ' seconds.';
        }, {once:true});
        audio.addEventListener('error', () => {
          if ($('info')) $('info').textContent = 'This audio file could not be opened. Try an MP3 or WAV file.';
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
