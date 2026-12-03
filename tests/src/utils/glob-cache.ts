import assert from "assert";
import { minimatch } from "minimatch";
import { getMatcher, matchGlob } from "../../../src/utils/glob-cache.ts";

describe("getMatcher", () => {
  it("reuses the same Minimatch instance for the same pattern", () => {
    assert.strictEqual(getMatcher("**/*.json"), getMatcher("**/*.json"));
  });
  it("creates a separate instance for each pattern", () => {
    assert.notStrictEqual(getMatcher("**/*.json"), getMatcher("**/*.jsonc"));
  });
  it("compiles patterns with dot: true", () => {
    assert.strictEqual(getMatcher("*.json").options.dot, true);
  });
});

describe("matchGlob", () => {
  it("matches a filename against a glob pattern", () => {
    assert.strictEqual(matchGlob("foo/bar.json", "**/*.json"), true);
    assert.strictEqual(matchGlob("foo/bar.jsonc", "**/*.json"), false);
  });
  it("matches dotfiles", () => {
    assert.strictEqual(matchGlob(".eslintrc.json", "*.json"), true);
    assert.strictEqual(matchGlob(".github/workflows/ci.yml", "**/*.yml"), true);
  });
  it("matches like minimatch() with dot: true", () => {
    const patterns = [
      "*.json",
      "**/*.json",
      "package.json",
      ".eslintrc",
      "**/.eslintrc.json",
      "tsconfig*.json",
      "*.{json,jsonc}",
      "!package-lock.json",
    ];
    const filenames = [
      "package.json",
      "package-lock.json",
      "foo.json",
      "foo.jsonc",
      ".eslintrc.json",
      "nested/dir/file.json",
      ".github/workflows/ci.yml",
      "tsconfig.build.json",
    ];
    for (const pattern of patterns) {
      for (const filename of filenames) {
        assert.strictEqual(
          matchGlob(filename, pattern),
          minimatch(filename, pattern, { dot: true }),
          `${filename} against ${pattern}`,
        );
      }
    }
  });
});
