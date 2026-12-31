#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { compareEnvKeys } from "./env-check.js";

const VERSION = "0.1.0";
const USAGE = `DevKit ${VERSION}

A small command-line entry point for practical developer utilities.

Usage:
  devkit [option]
  devkit env-check <example-file> <target-file>

Options:
  -h, --help      Show this help message
  -v, --version   Show the installed version

Commands:
  env-check       Compare environment variable names only; never prints values
`;

function main(args: string[]): number {
  if (args[0] === "env-check") {
    if (args.length !== 3) {
      process.stderr.write(`Usage: devkit env-check <example-file> <target-file>\n`);
      return 2;
    }
    try {
      const result = compareEnvKeys(readFileSync(args[1], "utf8"), readFileSync(args[2], "utf8"));
      if (result.missing.length) process.stdout.write(`Missing required keys: ${result.missing.join(", ")}\n`);
      else process.stdout.write("All required environment keys are present.\n");
      if (result.duplicates.length) process.stdout.write(`Duplicate keys: ${result.duplicates.join(", ")}\n`);
      if (result.malformed) process.stdout.write(`Malformed lines: ${result.malformed}\n`);
      return result.missing.length || result.malformed || result.duplicates.length ? 1 : 0;
    } catch (error) {
      process.stderr.write(`Could not read env files: ${error instanceof Error ? error.message : "unknown error"}\n`);
      return 2;
    }
  }

  if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
    if (args.length > 1) {
      process.stderr.write(`Unexpected argument: ${args.slice(1).join(" ")}\n\n${USAGE}`);
      return 2;
    }
    process.stdout.write(USAGE);
    return 0;
  }
  if (args.length === 1 && (args[0] === "--version" || args[0] === "-v")) {
    process.stdout.write(`${VERSION}\n`);
    return 0;
  }
  process.stderr.write(`Unknown option or argument: ${args.join(" ")}\n\n${USAGE}`);
  return 2;
}

process.exitCode = main(process.argv.slice(2));
