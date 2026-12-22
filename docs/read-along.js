// Build once per story. A timing entry can cover more than one printed word.
const ReadAlong = (() => {
  function captions(timings) {
    const sentences = [];
    for (const paragraph of timings.paragraphs) {
      let cursor = 0;
      let group = [];
      for (const word of paragraph.words) {
        const start = paragraph.text.indexOf(word.text, cursor);
        if (start < 0) throw new Error("Caption does not match its recording");
        let end = start + word.text.length;
        while (end < paragraph.text.length && !/\s/.test(paragraph.text[end])) end++;
        const display = paragraph.text.slice(cursor, end).trim();
        group.push({ ...word, display });
        cursor = end;
        if (/[.!?]["”’']?$/.test(display)) {
          sentences.push(group);
          group = [];
        }
      }
      if (group.length) sentences.push(group);
    }
    if (!sentences.length) throw new Error("Missing word timings");
    return sentences.map(words => ({ startMs: words[0].startMs, words }));
  }

  // During a pause between sentences keep the last one visible. A seek in
  // either direction must give the same result as continuous playback.
  function indexAt(cues, ms) {
    let low = 0;
    let high = cues.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (cues[mid].startMs <= ms) low = mid + 1;
      else high = mid;
    }
    return Math.max(0, low - 1);
  }

  return { captions, indexAt };
})();
if (typeof module !== "undefined") module.exports = ReadAlong;
