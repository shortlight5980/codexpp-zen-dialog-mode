codexPlus.extension((ctx) => {
  const id = 'zen-dialog-mode';
  const key = 'zen-mode-enabled';
  const branch = 'data-zen-dialog-branch';
  const stage = 'data-zen-dialog-stage';
  const mode = 'data-codexpp-zen-mode';
  const editorSelector = '[data-composer-markdown][contenteditable="true"], [data-codex-composer="true"]';
  let enabled = ctx.storage.get(key, false) === true;
  if (ctx.config.onLoad === 'zen') enabled = true;
  if (ctx.config.onLoad === 'normal') enabled = false;
  let current = null;
  const marked = new Set();

  const exit = document.createElement('button');
  exit.id = 'codex-plus-ext-zen-dialog-exit';
  exit.setAttribute('data-codex-plus-ext', id);
  exit.type = 'button';
  exit.hidden = true;
  exit.title = '退出极简模式';
  exit.setAttribute('aria-label', exit.title);
  exit.innerHTML = '<svg data-codex-plus-ext="zen-dialog-mode" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path data-codex-plus-ext="zen-dialog-mode" d="m3 21 6-6m-5 0h5v5m12-17-6 6m5 0h-5V4"/></svg>';

  function locate() {
    // Depending on the shell layout, the active-page marker can be above or below main.
    const composers = document.querySelectorAll('[data-app-shell-frame] main[data-app-shell-main-surface] [data-codex-composer-root]');
    for (const composer of composers) {
      if (composer.closest('[data-app-shell-active-page="false"], [hidden]')) continue;
      const editor = composer.querySelector(editorSelector);
      if (!editor) continue;
      const page = composer.closest('[data-app-shell-active-page="true"]');
      if (!page && !composer.getClientRects().length) continue;
      const activity = composer.closest('[data-request-input-activity-root]');
      if (activity) return activity;
      const surface = composer.closest('[data-includes-composer]') || page;
      const transcript = surface?.querySelector('[data-thread-find-target="conversation"]');
      if (!transcript) return composer;
      let shared = composer;
      while (shared && !shared.contains(transcript)) shared = shared.parentElement;
      if (shared && surface.contains(shared)) return shared;
    }
    return null;
  }

  function clearStage() {
    document.documentElement.removeAttribute(mode);
    exit.hidden = true;
    if (current) current.removeAttribute(stage);
    for (const node of marked) node.removeAttribute(branch);
    marked.clear();
    current = null;
  }

  function refresh() {
    const next = enabled ? locate() : null;
    if (next === current && (!next || marked.has(next.parentElement))) return;
    clearStage();
    if (!next) return;
    const shell = next.closest('[data-app-shell-frame]');
    if (!shell) return;
    current = next;
    next.setAttribute(stage, next.matches('[data-codex-composer-root]') ? 'compose' : 'thread');
    for (let node = next.parentElement; node; node = node.parentElement) {
      node.setAttribute(branch, '');
      marked.add(node);
      if (node === shell) break;
    }
    document.documentElement.setAttribute(mode, 'true');
    exit.hidden = false;
  }

  function change(next) {
    enabled = next;
    ctx.storage.set(key, enabled);
    refresh();
  }
  const toggle = () => change(!enabled);

  ctx.effect(() => {
    document.body.append(exit);
    refresh();
    return () => { clearStage(); exit.remove(); };
  });
  ctx.onScan(refresh);
  ctx.listen(exit, 'click', () => {
    const editor = current?.querySelector(editorSelector);
    change(false);
    if (editor?.isConnected) editor.focus({ preventScroll: true });
  });
  ctx.registerMenuItem({ label: '与神对话', description: '极简对话模式', buttonLabel: '切换模式', onActivate: ({ close }) => { close(); toggle(); } });
  ctx.registerCommand({ name: 'zen', description: '进入或退出极简对话模式', run: toggle });
  ctx.registerShortcut({ key: 'Mod+Alt+Z', run: toggle });
});
