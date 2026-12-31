# Environment key checker

`devkit env-check <example-file> <target-file>` compares the variable names in a reference file with a local configuration file.

## What it checks

- Required variable names absent from the target
- Duplicate assignments in the target
- Non-comment lines that do not follow a `NAME=value` format

## Safety properties

The parser uses only the key portion of each assignment. It never echoes, stores, or compares values, and output reports only key names and malformed-line counts. Keep example files free of real credentials anyway.

## Example

```bash
devkit env-check .env.example .env
```

A missing required key or malformed/duplicate target line returns exit code 1. Incorrect command arguments or file read errors return exit code 2. A clean comparison returns 0.

The checker is intentionally not a dotenv interpreter: it supports comments, blank lines, and simple assignments but does not expand variables, parse shell quoting, or evaluate commands.
