// @ts-check
(() => {
  /** @param {HTMLElement} source */
  async function copyText(source) {
    try {
      await navigator.clipboard.writeText(source.textContent ?? '');
      return 'Copied!';
    } catch {
      // Keep the original groups selected if the browser blocks clipboard access.
      window.getSelection()?.selectAllChildren(source);
      return 'Copy manually';
    }
  }

  for (const button of document.querySelectorAll('button[data-copy-target]')) {
    if (!(button instanceof HTMLButtonElement)) continue;
    const source = document.getElementById(button.dataset.copyTarget ?? '');
    if (!source) continue;

    const label = button.textContent;
    let busy = false;
    button.hidden = false;
    button.setAttribute('aria-live', 'polite');
    button.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      button.textContent = await copyText(source);
      window.setTimeout(() => {
        button.textContent = label;
        busy = false;
      }, 2200);
    });
  }
})();
