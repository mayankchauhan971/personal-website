// Shared helpers for the Writing feed and About page.

export function toDateString(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.slice(0, 10);
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return '';
}

export function formatDate(value) {
  const iso = toDateString(value);
  if (!iso) return '';
  const parsed = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function dateTimestamp(value) {
  const iso = toDateString(value);
  if (!iso) return -Infinity;
  const parsed = Date.parse(`${iso}T00:00:00Z`);
  return Number.isNaN(parsed) ? -Infinity : parsed;
}

export function getCategoryLabel(category) {
  if (!category) return '';
  if (category === 'learn-in-public') return 'Learn in Public';
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function formatSourceAttribution(book, author) {
  if (book && author) return `From ${book} by ${author}`;
  if (book) return `From ${book}`;
  if (author) return `By ${author}`;
  return '';
}

export function normalizeTopic(tag) {
  if (!tag) return '';
  const normalized = String(tag).trim().toLowerCase().replace(/[\s_]+/g, '-');
  if (normalized === 'learning-in-public') return 'learn-in-public';
  if (normalized === 'ai-engineering') return 'engineering';
  if (['product', 'engineering', 'curiosity', 'learn-in-public'].includes(normalized)) {
    return normalized;
  }
  return '';
}

export function isLegacyLinkedIn(article) {
  if (article.data.legacyLinkedIn) return true;
  // Fallback for embedded LinkedIn content that may not carry the explicit flag.
  return /linkedin\.com\/(embed|posts)/i.test(article.body || '');
}

export function estimateReadingTime(markdown) {
  const text = String(markdown || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text ? text.split(' ').length : 0;
  if (!words) return null;
  return Math.max(1, Math.ceil(words / 200));
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));
}

function renderInlineMarkdown(text) {
  let html = escapeHtml(text);
  const codeSpans = [];

  html = html.replace(/`([^`]+)`/g, (_, code) => {
    codeSpans.push(code);
    return `\u0000CODE${codeSpans.length - 1}\u0000`;
  });

  html = html.replace(
    /\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g,
    (_, label, url) => {
      const rawUrl = url.replace(/&amp;/g, '&');
      if (!/^(https?:\/\/|mailto:|\/|#)/i.test(rawUrl)) return label;
      return `<a href="${url}">${label}</a>`;
    }
  );

  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');

  html = html.replace(/\u0000CODE(\d+)\u0000/g, (_, index) => {
    return `<code>${codeSpans[Number(index)]}</code>`;
  });

  return html;
}

// Returns the first `limit` real paragraphs from a markdown body. Blocks such
// as headings, lists, tables, quotes, code fences and raw HTML are skipped so
// the excerpt always starts with actual prose paragraphs.
export function extractFirstParagraphs(markdown, limit = 2) {
  const source = String(markdown || '').replace(/\r\n/g, '\n').trim();
  if (!source) return [];

  const blocks = source.split(/\n{2,}/);
  const paragraphs = [];

  for (const rawBlock of blocks) {
    const block = rawBlock.trim();
    if (!block) continue;
    if (/^(#{1,6}\s|>|```|~~~|\||[-*+]\s|\d+\.\s|<|!\[|---)/.test(block)) continue;

    const singleLine = block.replace(/\s*\n\s*/g, ' ').trim();
    if (!singleLine || /^&nbsp;$/.test(singleLine)) continue;

    paragraphs.push(renderInlineMarkdown(singleLine));
    if (paragraphs.length >= limit) break;
  }

  return paragraphs;
}
