export function truncate(text, len = 160) {
  if (!text) return '';
  return text.length > len ? text.slice(0, len - 1) + '…' : text;
}

export function toHashtag(topic) {
  if (!topic) return '';
  const t = topic.startsWith('#') ? topic : `#${topic}`;
  return t.replace(/\s+/g, '')
}
