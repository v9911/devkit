/** Compare env-file keys without ever reading values into output. */

export interface EnvCheckResult {
  missing: string[];
  malformed: number;
  duplicates: string[];
}

function parseKeys(content: string): { keys: Set<string>; malformed: number; duplicates: string[] } {
  const keys = new Set<string>();
  const duplicates = new Set<string>();
  let malformed = 0;

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = /^([A-Za-z_][A-Za-z0-9_]*)\s*=/.exec(line);
    if (!match) {
      malformed += 1;
      continue;
    }
    const key = match[1];
    if (keys.has(key)) duplicates.add(key);
    keys.add(key);
  }

  return { keys, malformed, duplicates: [...duplicates].sort() };
}

export function compareEnvKeys(example: string, target: string): EnvCheckResult {
  const required = parseKeys(example);
  const actual = parseKeys(target);
  return {
    missing: [...required.keys].filter((key) => !actual.keys.has(key)).sort(),
    malformed: actual.malformed,
    duplicates: actual.duplicates,
  };
}
