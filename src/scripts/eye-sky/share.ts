/**
 * Share button of the Eye-Sky hero (PRD FE-15). The button ships `hidden` and is revealed here, so
 * visitors without JS never see a control that does nothing.
 * Order of attempts: Web Share API, then the clipboard, then a prompt with the link to copy.
 */
const SHOWN_FOR_MS = 2200;

export function initShare(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-share]');
  const note = document.querySelector<HTMLElement>('[data-share-note]');
  if (!button) return;
  button.hidden = false;

  let timer: number | undefined;
  const tell = (message: string): void => {
    if (!note) return;
    note.textContent = message;
    note.dataset.show = 'true';
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      note.dataset.show = 'false';
      note.textContent = '';
    }, SHOWN_FOR_MS);
  };

  button.addEventListener('click', async () => {
    const url = location.href;
    const data = { title: document.title, text: button.dataset.shareText ?? '', url };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        // the visitor closed the share sheet: nothing to report
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      tell('Link copied');
    } catch {
      window.prompt('Copy this link', url);
    }
  });
}
