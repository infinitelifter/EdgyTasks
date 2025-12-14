export const inferHighPriority = (taskName?: string) => (taskName ?? '').toLowerCase().includes('high priority');

export const normalizeHighPriority = (rawName: string, enabled: boolean) => {
  const name = rawName.trim();
  const has = name.toLowerCase().includes('high priority');

  if (enabled) {
    if (has) return name;
    return `High priority - ${name}`.trim();
  }

  if (!has) return name;

  const prefixVariants = [/^high priority\s*-\s*/i, /^high priority\s*:\s*/i, /^high priority\s+/i];
  for (const re of prefixVariants) {
    if (re.test(name)) return name.replace(re, '').trim();
  }

  return name;
};
