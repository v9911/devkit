<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&height=170&color=0:0B1220,55:172033,100:1D4ED8&text=DEVKIT&fontSize=58&fontColor=F8FAFC&fontAlignY=42&desc=Small%20tools.%20Less%20friction.%20Better%20flow.&descSize=15&descColor=BFDBFE&descAlignY=68" width="100%" alt="DevKit — Small tools. Less friction. Better flow." />

**A modular TypeScript toolkit for everyday engineering workflows.**

![TypeScript](https://img.shields.io/badge/TypeScript-5.8%2B-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)
![Status](https://img.shields.io/badge/Status-Early_development-orange)

</div>

---

## What is DevKit?

DevKit is a home for small developer utilities that turn repeated project chores into predictable commands. The first release establishes a strict TypeScript CLI foundation; focused utilities will be added as separate, independently testable commands.

The initial CLI deliberately stays small. It exposes a stable help/version contract and gives the project a build and test workflow before more functionality is introduced.

## Current functionality

| Command | Behavior |
| --- | --- |
| `devkit --help` / `devkit -h` | Prints usage and available options |
| `devkit --version` / `devkit -v` | Prints the installed CLI version |
| `devkit` | Shows help when no option is supplied |
| `env-check <example-file> <target-file>` | Compares required variable names, reports missing/duplicate keys and malformed lines, and never prints values |
| Unknown option | Prints an actionable error and exits with code `2` |

## Quick start

**Requirements:** Node.js 20 or newer and npm.

```bash
npm install
npm run build
npm test
npm start -- --help
npm start -- --version
```

To invoke the CLI through npm's local binary resolution:

```bash
npx --no-install devkit --help
```

The package is currently private and is not published to the npm registry.

Detailed behavior and parser limitations are described in [the env-check guide](docs/env-check.md).\n\n## Development

```bash
npm install
npm run build
npm test
```

Tests use Node.js's built-in test runner and spawn the compiled CLI. They do not need network access or external services.

## Project structure

```text
src/
  cli.ts              # CLI option handling and process exit codes
  node-globals.d.ts   # Minimal Node process typing for the compiler
tests/
  cli.test.mjs        # End-to-end CLI contract tests
```

The implementation has no runtime dependencies. TypeScript is the only development dependency.

## Design principles

- **Focused commands:** one clear responsibility per utility.
- **Predictable behavior:** explicit exit codes and useful error output.
- **Safe defaults:** no file changes or network calls unless a command explicitly requires them.
- **Small dependency surface:** prefer Node.js built-ins where practical.
- **Testable interfaces:** verify observable CLI behavior without external services.

## Roadmap

- [x] Establish a strict TypeScript CLI, build, and test foundation
- [x] Add a safe environment-file validator that never prints values
- [ ] Add repository health checks with clear, machine-usable results
- [ ] Introduce project scaffolding only after its templates have real consumers
- [ ] Document release and publishing rules before making the package public

## Contributing

Keep new utilities small and independently testable. Include usage examples, edge cases, and failure behavior. Do not introduce a dependency unless it solves a concrete problem that Node.js built-ins cannot reasonably handle.

## License

See the [LICENSE](LICENSE) file.

<div align="center">

*Build the tools you wish every project already had.*

</div>
