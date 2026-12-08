codexPlus.extension((ctx) => {
  ctx.effect(() => {
    const style = document.createElement('style');
    style.id = 'codex-plus-ext-zen-dialog-mode-style';
    style.setAttribute('data-codex-plus-ext', 'zen-dialog-mode');
    style.textContent = `
      @scope (html[data-codexpp-zen-mode]) {
        /* Keep only the shell branches that lead to the current chat, plus native prompts. */
        [data-zen-dialog-branch] > :not([data-zen-dialog-branch], [data-zen-dialog-stage], dialog, [role=dialog], [role=alertdialog], [role=alert], [aria-modal=true], [aria-live]):not(:has(dialog[open], [role=dialog], [role=alertdialog], [aria-modal=true], [role=alert])) {
          display: none !important;
        }
        aside[data-app-shell-left-panel-appearance], #app-shell-sidebar, [data-app-navigation-rail],
        header[data-app-shell-titlebar], [data-app-shell-frame] > :has(> [role=menubar]),
        [data-browser-host-root], [data-summary-panel-variant], [data-pip-obstacle=thread-summary-panel] {
          display: none !important;
        }
        [data-zen-dialog-branch][data-app-shell-frame], main[data-zen-dialog-branch] {
          --app-shell-application-menu-height: 0px !important;
          --app-shell-titlebar-height: 0px !important;
          --app-shell-header-height: 0px !important;
          --app-shell-main-toolbar-height: 0px !important;
          --app-shell-content-fade-height: 0px !important;
        }
        main[data-zen-dialog-branch] {
          position: fixed !important;
          inset: 0 !important;
          margin: 0 !important;
          width: auto !important;
          height: auto !important;
          max-width: none !important;
          border: 0 !important;
          border-radius: 0 !important;
          box-shadow: none !important;
        }
        main[data-zen-dialog-branch] > [data-zen-dialog-branch] { padding-block-start: 0 !important; }
        [data-zen-dialog-branch][data-app-shell-main-content-layout] {
          min-width: 0 !important;
          flex: 1 1 100% !important;
          max-width: none !important;
        }
        [data-zen-dialog-branch][data-codex-composer-reference-drop-target] { padding-inline: 0 !important; }
        [data-zen-dialog-stage] {
          --zen-measure: 46rem;
          --zen-gutter: clamp(14px, 4%, 32px);
          --thread-content-x: 0px !important;
          --thread-content-responsive-max-width: var(--zen-measure) !important;
          --thread-floating-panel-width: 0px !important;
        }
        :is([data-thread-user-message-navigation-content], [data-thread-composer-backdrop]) {
          box-sizing: border-box !important;
          inline-size: 100% !important;
          max-inline-size: calc(var(--zen-measure, 46rem) + 2 * var(--zen-gutter, 24px)) !important;
          margin-inline: auto !important;
          padding-inline: var(--zen-gutter, 24px) !important;
        }
        [data-zen-dialog-stage=compose] {
          position: fixed !important;
          inset-inline: 0 !important;
          inset-block-end: 26px !important;
          width: min(46rem, calc(100% - 32px)) !important;
          margin-inline: auto !important;
        }
        [data-codex-plus-ui-slot='composer.above'], [data-codex-plus-ui-slot='composer.below'],
        [data-codex-plus-ui-slot='thread.top'], [data-codex-plus-ui-slot='thread.bottom'],
        [data-codex-plus-ui-slot='turn.after'], [data-codex-plus-ui-slot='activity.after'],
        [data-thread-find-target=conversation] .turn-action-controls,
        [data-turn-key] > [role=separator][data-markdown-copy=exclude]:has(> time),
        [data-response-update-host] > [data-markdown-copy=exclude]:has(.turn-action-controls),
        [data-code-block-controls],
        [data-transcript-spacing] [data-spacing=item] > div:has(> div > div > span.tabular-nums:only-child):not(:has([data-history-message-id])),
        [data-transcript-spacing] > div > div:has(> button[aria-expanded]):not(:has([data-history-message-id], [role=alert], [role=dialog], [role=alertdialog], form)),
        [data-local-conversation-item-target-ids]:has(button[aria-expanded][aria-labelledby]):not(:has([data-history-message-id], [data-markdown-text-style], form, input, textarea, select, [role=radiogroup], [role=dialog], [role=alertdialog], [role=alert], [aria-live=assertive], button:not([aria-expanded]):not([aria-label]))) {
          display: none !important;
        }
        [data-composer-leading-controls], [data-composer-attachments]:empty { display: none !important; }
        [data-composer-trailing-controls]:has(button.bg-composer-primary) :not(button.bg-composer-primary, button.bg-composer-primary *):not(:has(button.bg-composer-primary)) { display: none !important; }
        [data-composer-trailing-controls] :has(button.bg-composer-primary) { display: contents !important; }
        [data-composer-surface-variant] { position: relative !important; }
        [data-composer-input] [data-composer-markdown][contenteditable=true] {
          align-content: safe center !important;
        }
        [data-composer-markdown] [data-empty-paragraph][data-placeholder]::before {
          color: color-mix(in srgb, var(--codex-plus-text, CanvasText) 52%, transparent) !important;
        }
        [data-composer-footer-responsive]:has([data-composer-input]):has(button.bg-composer-primary) {
          display: block !important;
          padding: 12px 48px 4px 12px !important;
        }
        [data-composer-footer-responsive] > :has([data-composer-trailing-controls]):not(:has([data-composer-input])) {
          height: 0 !important;
          min-height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
        }
        [data-composer-footer-responsive] button.bg-composer-primary {
          position: absolute !important;
          inset-inline-end: 8px !important;
          inset-block-end: 16px !important;
          margin: 0 !important;
          width: 32px !important;
          height: 32px !important;
        }
        [data-composer-footer-responsive] button.bg-composer-primary:is([aria-label*='语音'], [aria-label*='voice chat' i]) { visibility: hidden !important; }
        :scope::after { content: ''; position: fixed; inset: 0 0 auto 48px; height: 10px; -webkit-app-region: drag; pointer-events: none; z-index: 2; }
        #codex-plus-ext-zen-dialog-exit:not([hidden]) {
          position: fixed;
          inset: 0 auto auto 0;
          z-index: 45;
          box-sizing: border-box;
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          margin: 0;
          padding: 0;
          border: 0;
          border-radius: 5px;
          background: transparent;
          color: var(--codex-plus-text, CanvasText);
          cursor: pointer;
          opacity: 0;
          -webkit-app-region: no-drag;
          transition: opacity 120ms ease;
        }
        #codex-plus-ext-zen-dialog-exit:is(:hover, :focus-visible) { opacity: 0.78; }
        #codex-plus-ext-zen-dialog-exit:focus-visible { outline: 1px solid currentColor; outline-offset: -4px; }
        @media (prefers-reduced-motion: reduce) { #codex-plus-ext-zen-dialog-exit { transition: none; } }
      }
    `;
    document.head.append(style);
    return () => style.remove();
  });
});
