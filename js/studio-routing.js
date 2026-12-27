(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);

  const maps = {
    story: ['scenes', 'script', 'characters', 'audio', 'settings', 'export'],
    '2d': ['scenes', 'script', 'characters', 'audio', 'settings', 'export'],
    '3d': ['scenes', 'characters', 'objects', 'audio', 'settings', 'export'],
    textvideo: ['text', 'settings', 'export'],
    code: ['code', 'settings', 'export'],
    cast: ['characters', 'scenes', 'audio', 'settings', 'export'],
    business: ['scenes', 'script', 'characters', 'audio', 'settings', 'export'],
    greetings: ['scenes', 'script', 'characters', 'audio', 'settings', 'export'],
    postcast: ['scenes', 'audio', 'effects', 'settings', 'export'],
    effects: ['effects']
  };

  const names = {
    textvideo: { text: 'Templates & Preview' },
    code: { code: 'Code editor' },
    story: { characters: 'Cast' },
    '2d': { scenes: 'Timeline', characters: 'Cast', settings: 'Canvas' },
    '3d': { characters: 'Cast', objects: 'Objects', settings: 'Scene setup' },
    cast: { characters: 'Cast Studio', scenes: 'Timeline' },
    postcast: { scenes: 'Project', audio: 'Audio mix', effects: 'Finishing' },
    effects: { effects: 'Effects Playground' }
  };

  const defaultLabels = {
    scenes: 'Scenes',
    audio: 'Audio',
    script: 'Script',
    characters: 'Cast',
    text: 'Text',
    code: 'Code',
    effects: 'Effects',
    settings: 'Settings',
    objects: 'Objects',
    export: 'Export'
  };

  const hideDockPanels = new Set(['characters', 'text', 'code', 'effects', 'objects']);
  let active = 'story';

  function syncDockForPanel(panel) {
    const dock = $('sg-preview-dock');
    if (dock) dock.hidden = hideDockPanels.has(panel);
  }

  function syncExportButtons() {
    const mainBtn = $('sg-export-main-rec');
    const crec = $('crec');
    const krec = $('krec');
    const hrec = $('hrec');
    if (mainBtn) mainBtn.hidden = ['cast', 'textvideo', 'code', 'effects'].includes(active);
    if (crec) crec.hidden = active !== 'cast';
    if (krec) krec.hidden = active !== 'textvideo';
    if (hrec) hrec.hidden = active !== 'code';
  }

  function apply() {
    const allowed = maps[active] || maps.story;
    document.querySelectorAll('#sg-workspace-tabs [data-panel]').forEach((b) => {
      const k = b.dataset.panel;
      b.hidden = !allowed.includes(k);
      b.textContent = (names[active] && names[active][k]) || defaultLabels[k] || k;
    });
    document.body.classList.toggle('sg-studio-effects', active === 'effects');
    document.body.classList.toggle('sg-studio-textvideo', active === 'textvideo');
    document.body.classList.toggle('sg-studio-code', active === 'code');

    syncExportButtons();
    const first = allowed[0];
    const tab = document.querySelector('#sg-workspace-tabs [data-panel="' + first + '"]');
    if (tab) tab.click();
    syncDockForPanel(first);
  }

  document.addEventListener('click', (e) => {
    const tab = e.target.closest('#sg-workspace-tabs [data-panel]');
    if (tab) {
      syncDockForPanel(tab.dataset.panel);
      syncExportButtons();
      return;
    }
    const nav = e.target.closest('.sg-topnav [data-nav]');
    if (nav) {
      const target = nav.dataset.nav;
      if (target === 'cast') {
        active = 'cast';
        setTimeout(() => { apply(); }, 0);
      } else if (target === 'text') {
        active = 'textvideo';
        setTimeout(() => { apply(); }, 0);
      } else if (target === 'workshop') {
        if (['cast', 'textvideo', 'code', 'effects'].includes(active)) active = 'story';
        setTimeout(() => { apply(); }, 0);
      }
      return;
    }
    const card = e.target.closest('[data-tool]');
    if (card) {
      active = card.dataset.tool || 'story';
      setTimeout(() => { apply(); }, 0);
      return;
    }
    if (e.target.closest('#sg-top-start') || e.target.closest('#sg-demo-jump') || e.target.closest('#sg-bottom-start')) {
      active = 'story';
      setTimeout(() => { apply(); }, 0);
      return;
    }
    if (e.target.closest('#sg-open-workshop') || e.target.closest('#sg-skip-workshop')) {
      setTimeout(() => { apply(); }, 0);
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    const tabs = $('sg-workspace-tabs');
    const body = document.querySelector('.sg-workspace-body');
    if (tabs && body) {
      const ex = document.createElement('button');
      ex.type = 'button';
      ex.dataset.panel = 'export';
      ex.setAttribute('role', 'tab');
      ex.setAttribute('aria-selected', 'false');
      ex.textContent = 'Export';
      tabs.appendChild(ex);

      const panel = document.createElement('div');
      panel.className = 'sg-tab-panel';
      panel.id = 'sg-panel-export';
      panel.innerHTML = '<h2>Export video</h2><p>Record and download the output from the active studio right in your browser.</p><div id="sg-export-controls"></div>';
      body.appendChild(panel);

      const exportControls = $('sg-export-controls');
      const mainRecBtn = document.createElement('button');
      mainRecBtn.type = 'button';
      mainRecBtn.id = 'sg-export-main-rec';
      mainRecBtn.className = 'sg-primary';
      mainRecBtn.textContent = 'Record main video';
      mainRecBtn.addEventListener('click', () => {
        const recBtn = $('rec');
        if (recBtn) recBtn.click();
      });
      exportControls.appendChild(mainRecBtn);

      ['crec', 'krec', 'hrec'].forEach((id) => {
        const n = $(id);
        if (n) {
          n.classList.add('sg-primary');
          exportControls.appendChild(n);
        }
      });
      syncExportButtons();
    }
  });
})();