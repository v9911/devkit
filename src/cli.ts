#!/usr/bin/env node

const VERSION = "0.1.0";
const USAGE = `DevKit ${VERSION}

A small command-line entry point for practical developer utilities.

Usage:
  devkit [option]

Options:
  -h, --help      Show this help message
  -v, --version   Show the installed version
`;

function main(args: string[]): number {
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

  const received = args.join(" ");
  process.stderr.write(`Unknown option or argument: ${received}\n\n${USAGE}`);
  return 2;
}

process.exitCode = main(process.argv.slice(2));
