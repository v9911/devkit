import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import test from "node:test";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cliPath = resolve(projectRoot, "dist/cli.js");

function runCli(...args) {
  return spawnSync(process.execPath, [cliPath, ...args], {
    cwd: projectRoot,
    encoding: "utf8",
  });
}

test("shows help when no option is provided", () => {
  const result = runCli();
  assert.equal(result.status, 0);
  assert.match(result.stdout, /Usage:\s+devkit \[option\]/);
  assert.match(result.stdout, /--help/);
  assert.equal(result.stderr, "");
});

test("supports --help and -h", () => {
  for (const option of ["--help", "-h"]) {
    const result = runCli(option);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /A small command-line entry point/);
  }
});

test("prints the current package version", () => {
  for (const option of ["--version", "-v"]) {
    const result = runCli(option);
    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), "0.1.0");
  }
});

test("rejects unknown options with a non-zero exit code", () => {
  const result = runCli("--unknown");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Unknown option or argument: --unknown/);
  assert.match(result.stderr, /Usage:/);
});

test("rejects unexpected positional arguments", () => {
  const result = runCli("generate", "something");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Unknown option or argument: generate something/);
});


test("env-check reports missing names without exposing values", () => {
  const { mkdtempSync, writeFileSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const directory = mkdtempSync(resolve(tmpdir(), "devkit-env-"));
  try {
    const example = resolve(directory, "example.env");
    const target = resolve(directory, "target.env");
    writeFileSync(example, "API_TOKEN=super-secret\\nPORT=3000\\n# comment\\n");
    writeFileSync(target, "PORT=8080\\n");
    const result = runCli("env-check", example, target);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /API_TOKEN/);
    assert.doesNotMatch(result.stdout, /super-secret|8080|3000/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});


test("env-check reports duplicate keys and malformed lines", () => {
  const { mkdtempSync, writeFileSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const directory = mkdtempSync(resolve(tmpdir(), "devkit-env-"));
  try {
    const example = resolve(directory, "example.env");
    const target = resolve(directory, "target.env");
    writeFileSync(example, "PORT=3000\\n");
    writeFileSync(target, "PORT=8080\\nPORT=9000\\ninvalid line\\n");
    const result = runCli("env-check", example, target);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /Duplicate keys: PORT/);
    assert.match(result.stdout, /Malformed lines: 1/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("env-check validates command arity", () => {
  const result = runCli("env-check", "only-one-file");
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage: devkit env-check/);
});
