/* Keep Russian short prepositions with the following word, including dynamic UI. */
(() => {
  const pattern = /(?<![\p{L}\p{N}_-])(из-под|из-за|передо|между|через|около|возле|вдоль|вокруг|перед|безо|подо|надо|для|без|при|про|над|под|обо|ото|либо|или|не|ни|да|во|ко|со|об|от|до|по|за|из|на|но|в|к|с|у|о|и|а)([ \t\r\n]+)(?=[\p{L}\p{N}«„“"(])/giu;
  const skip = 'script,style,pre,code,textarea,svg,math,[contenteditable]:not([contenteditable="false"]),[data-no-typography]';
  const blocks = 'p,h1,h2,h3,h4,h5,h6,li,dt,dd,button,label,figcaption,summary,td,th,caption,legend,div,section,article,nav,header,footer';
  let observer;
  let scheduled = false;
  function apply() {
    observer?.disconnect();
    const groups = new Map(), runs = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === 'BR') groups.delete(node.parentElement.closest(blocks) || node.parentElement);
        continue;
      }
      if (!node.parentElement || node.parentElement.closest(skip)) continue;
      const block = node.parentElement.closest(blocks) || node.parentElement;
      if (!groups.has(block)) { const run = []; groups.set(block, run); runs.push(run); }
      groups.get(block).push(node);
    }
    for (const nodes of runs) {
      let text = '', offset = 0;
      const spans = nodes.map(node => {
        const span = { node, start: offset, end: offset + node.data.length, chars: [...node.data] };
        // Offsets and replacement positions use UTF-16, as JavaScript regex indices do.
        span.chars = node.data.split('');
        text += node.data; offset = span.end; return span;
      });
      pattern.lastIndex = 0;
      let changed = false;
      for (const match of text.matchAll(pattern)) {
        const start = match.index + match[1].length;
        for (let pos = start; pos < start + match[2].length; pos++) {
          const span = spans.find(s => pos >= s.start && pos < s.end);
          if (span) { span.chars[pos - span.start] = pos === start ? '\u00a0' : ''; changed = true; }
        }
      }
      // Keep punctuation attached on both sides; keep compound words intact.
      const punctuation = /[ \t\r\n\u00a0]+(?=[—–](?:[ \t\r\n\u00a0]|$))|(?<=[—–])[ \t\r\n\u00a0]+|[ \t\r\n\u00a0]+(?=-[ \t\r\n\u00a0])|(?<=-)[ \t\r\n\u00a0]+|(?<=[\p{L}\p{N}])-(?=[\p{L}\p{N}])/gu;
      for (const match of text.matchAll(punctuation)) {
        for (let pos = match.index; pos < match.index + match[0].length; pos++) {
          const span = spans.find(s => pos >= s.start && pos < s.end);
          if (span) {
            const next = pos === match.index ? (match[0] === '-' ? '\u2011' : '\u00a0') : '';
            if (span.chars[pos-span.start] !== next) { span.chars[pos-span.start] = next; changed = true; }
          }
        }
      }
      if (changed) for (const span of spans) {
        const next = span.chars.join('');
        if (next !== span.node.data) span.node.data = next;
      }
    }
    observer?.observe(document.body, { childList: true, characterData: true, subtree: true });
    scheduled = false;
  }
  observer = new MutationObserver(() => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(apply); }
  });
  apply();
})();
