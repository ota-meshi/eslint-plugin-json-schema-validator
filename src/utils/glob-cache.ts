import { Minimatch } from "minimatch";

/**
 * Options used for every glob matched through this module.
 * Dotfiles must be matched, and keeping the options fixed means patterns can
 * be cached by their string alone.
 */
const MATCH_OPTIONS = { dot: true } as const;

/** Compiled matchers, keyed by pattern. */
const matcherCache = new Map<string, Minimatch>();

/**
 * Get the cached {@link Minimatch} instance for the given pattern.
 * Compiling a pattern is expensive and the same patterns are tested against
 * every file (e.g. the SchemaStore catalog), so instances are reused.
 * @param pattern - The glob pattern to compile.
 * @returns The cached matcher for the pattern.
 */
export function getMatcher(pattern: string): Minimatch {
  let matcher = matcherCache.get(pattern);
  if (!matcher) {
    matcher = new Minimatch(pattern, { ...MATCH_OPTIONS });
    matcherCache.set(pattern, matcher);
  }
  return matcher;
}

/**
 * Check whether the given filename matches the given glob pattern.
 * @param filename - The filename to test.
 * @param pattern - The glob pattern to test against.
 * @returns `true` if the filename matches the pattern.
 */
export function matchGlob(filename: string, pattern: string): boolean {
  return getMatcher(pattern).match(filename);
}
