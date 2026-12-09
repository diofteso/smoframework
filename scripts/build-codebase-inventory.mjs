// SPDX-License-Identifier: Apache-2.0
// SPDX-FileCopyrightText: 2026 Nguyen Duc Canh
// SPDX-FileCopyrightText: 2026 Distributed Offensive Technology Solutions

import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const generator = 'scripts/build-codebase-inventory.mjs';
const outputs = ['docs/project/codebase-inventory.json', 'docs/project/codebase-coverage.md'];
const args = process.argv.slice(2);
if (args.some(arg => arg !== '--check') || args.length > 1) {
  console.error('Usage: node scripts/build-codebase-inventory.mjs [--check]');
  process.exit(2);
}
const check = args.includes('--check');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const canonicalTextBytes = bytes => {
  const canonical = Buffer.allocUnsafe(bytes.length);
  let length = 0;
  for (let index = 0; index < bytes.length; index++) {
    if (bytes[index] === 13 && bytes[index + 1] === 10) continue;
    canonical[length++] = bytes[index];
  }
  return canonical.subarray(0, length);
};
const countBy = (values, select) => {
  const counts = new Map();
  for (const value of values) {
    const key = select(value);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Object.fromEntries([...counts.keys()].sort().map(key => [key, counts.get(key)]));
};

// Folder scopes are neutral path boundaries, not copyright classifications.
const boundaryFor = file => {
  if (file.startsWith('third_party/')) return 'dependency-tree';
  if (/^(?:docs\/archive\/reference|reference|references)\//.test(file)) return 'reference';
  if (/^(?:docs\/archive|archive|attic)\//.test(file)) return 'archive';
  return 'first-party-tree';
};
const types = new Map([
  ['cpp-source', ['.cpp', '.cc', '.cxx', '.c++', '.cppm', '.ixx']],
  ['c-source', ['.c']],
  ['header', ['.h', '.hpp', '.hh', '.hxx', '.h++', '.ipp', '.inl', '.tpp', '.cuh']],
  ['assembly', ['.s', '.asm']],
  ['javascript', ['.js', '.mjs', '.cjs', '.jsx']],
  ['typescript', ['.ts', '.tsx', '.mts', '.cts']],
  ['python', ['.py']],
  ['shell', ['.sh', '.bash', '.zsh', '.fish']],
  ['powershell', ['.ps1', '.psm1', '.psd1']],
  ['batch', ['.bat', '.cmd']],
  ['web-component', ['.vue', '.svelte']],
  ['web-style', ['.css', '.scss', '.sass', '.less']],
  ['markup', ['.html', '.htm', '.xml', '.xsl']],
  ['schema', ['.sql', '.proto', '.fbs', '.idl', '.graphql', '.gql']],
  ['cmake', ['.cmake']],
  ['build-template', ['.in']],
  ['build-config', ['.json', '.yaml', '.yml', '.toml', '.ini', '.conf', '.cfg', '.properties']],
  ['makefile', ['.mk']],
  ['package-spec', ['.spec']],
  ['service-unit', ['.service', '.socket', '.timer']],
  ['source-asset', ['.svg']],
  ['binary-asset', ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico', '.woff', '.woff2', '.ttf', '.otf']],
  ['other-language-source', ['.rs', '.go', '.java', '.kt', '.kts', '.swift', '.cs', '.rb', '.php', '.lua', '.pl', '.ex', '.exs', '.erl', '.hs', '.ml', '.cu', '.glsl', '.hlsl', '.wgsl', '.wat']],
]);
const extensions = new Map([...types].flatMap(([type, suffixes]) => suffixes.map(suffix => [suffix, type])));
const kindFor = file => {
  const name = path.posix.basename(file);
  if (name === 'CMakeLists.txt') return 'cmake';
  if (/^(?:Dockerfile|Containerfile)(?:\..+)?$/.test(name)) return 'containerfile';
  if (['Makefile', 'GNUmakefile', 'Justfile'].includes(name)) return 'makefile';
  if (['.clang-format', '.clang-tidy', '.editorconfig', '.gitattributes', '.gitignore', '.gitmodules'].includes(name)) return 'build-config';
  if (/^(?:package|composer)\.json$/.test(name)) return 'package-manifest';
  if (/^(?:package-lock\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-lock\.yaml|Cargo\.lock)$/.test(name)) return 'dependency-lock';
  return extensions.get(path.posix.extname(file).toLowerCase()) ?? null;
};

// Manual, bounded evidence only. These references never imply every file in a
// grouped directory was reviewed, nor that evidence matches the current hash.
const reviews = [
  { id: 'wiring-topology', status: 'partial', report: 'docs/project/core-wiring-investigation.md', scope: 'Selected target links, source ownership, legacy facades and actual consumers.' },
  { id: 'synchronous-execution-flow', status: 'partial', report: 'docs/project/core-wiring-investigation.md', scope: 'Selected synchronous result/action paths and reported reproductions; no async/concurrency certification.' },
  { id: 'service-lifecycle-api-observation', status: 'partial', report: 'docs/project/core-wiring-investigation.md', scope: 'Selected service/subscription lifetimes, telemetry wiring and SDK surfaces.' },
];
const manualAttention = new Map([
  ['.', ['wiring-topology']],
  ['core', ['wiring-topology']],
  ['core/runtime', reviews.map(review => review.id)],
  ['core/runtime/engine', ['wiring-topology']],
  ['core/observability', ['wiring-topology', 'service-lifecycle-api-observation']],
  ['providers/blake3_provider', ['wiring-topology']],
  ['runtime', ['wiring-topology']],
  ['runtime/workerpool', ['wiring-topology']],
  ['sdk', ['service-lifecycle-api-observation']],
  ['sdk/client', ['service-lifecycle-api-observation']],
  ['sdk/plugin', ['service-lifecycle-api-observation']],
  ['cmd/smo-debug', ['service-lifecycle-api-observation']],
]);

const tracked = execFileSync('git', ['ls-files', '--cached', '-z'], {
  cwd: root, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024,
}).split('\0').filter(Boolean);
// Bootstrap exactly this known generator before git add. Never scan arbitrary
// untracked files, local build trees, credentials or private working directories.
const paths = [...new Set([...tracked, generator])].filter(file => !outputs.includes(file)).sort();
const cmakeFiles = new Set(paths.filter(file => boundaryFor(file) === 'first-party-tree' && path.posix.basename(file) === 'CMakeLists.txt'));
const groupFor = file => {
  if (file.startsWith('scripts/')) return { id: 'scripts', directory: 'scripts', rule: 'explicit-directory', cmakeFile: null };
  if (file.startsWith('.github/')) return { id: '.github', directory: '.github', rule: 'explicit-directory', cmakeFile: null };
  if (/^docs\/(?:\.vitepress|public)\//.test(file) || /^docs\/(?:package(?:-lock)?\.json|npm-shrinkwrap\.json|pnpm-lock\.yaml|yarn\.lock)$/.test(file)) {
    return { id: 'docs-site', directory: 'docs', rule: 'explicit-docs-site', cmakeFile: null };
  }
  let directory = path.posix.dirname(file);
  for (;;) {
    const candidate = directory === '.' ? 'CMakeLists.txt' : `${directory}/CMakeLists.txt`;
    if (cmakeFiles.has(candidate)) return { id: `cmake:${directory}`, directory, rule: 'nearest-first-party-cmake-directory', cmakeFile: candidate };
    if (directory === '.') return { id: 'unassigned', directory: '.', rule: 'no-cmake-ancestor', cmakeFile: null };
    directory = path.posix.dirname(directory);
  }
};

const inputs = [];
const nonInputs = [];
for (const file of paths) {
  const boundary = boundaryFor(file);
  const kind = kindFor(file);
  if (!kind) {
    nonInputs.push({ path: file, boundary });
    continue;
  }
  const absolute = path.join(root, file);
  const stat = await fs.lstat(absolute);
  let bytes;
  let hashEncoding;
  if (stat.isSymbolicLink()) {
    bytes = Buffer.from(await fs.readlink(absolute), 'utf8');
    hashEncoding = 'symlink-target-text-no-follow';
  } else {
    if (!stat.isFile()) throw new Error(`Not a regular tracked input: ${file}`);
    bytes = await fs.readFile(absolute);
    if (kind === 'binary-asset') hashEncoding = 'raw-bytes';
    else {
      if (bytes.includes(0)) throw new Error(`Unexpected NUL in text input: ${file}`);
      bytes = canonicalTextBytes(bytes);
      hashEncoding = 'text-bytes-crlf-to-lf';
    }
  }
  inputs.push({ path: file, boundary, kind, sha256: sha256(bytes), hashEncoding });
}

const footprint = files => sha256(Buffer.from(files.map(file => `${file.path}\0${file.kind}\0${file.hashEncoding}\0${file.sha256}\n`).join(''), 'utf8'));
const firstParty = inputs.filter(file => file.boundary === 'first-party-tree');
const grouped = new Map();
for (const file of firstParty) {
  const group = groupFor(file.path);
  if (!grouped.has(group.id)) grouped.set(group.id, { ...group, files: [] });
  grouped.get(group.id).files.push(file);
}
const modules = [...grouped.keys()].sort().map(id => {
  const group = grouped.get(id);
  const reviewReferences = manualAttention.get(group.directory) ?? [];
  return {
    ...group,
    fileCount: group.files.length,
    typeCounts: countBy(group.files, file => file.kind),
    reviewStatus: reviewReferences.length ? 'partial' : 'unreviewed',
    reviewReferences,
    reviewLimit: reviewReferences.length ? 'Selected historical attention only; neither every file nor current-hash review is established.' : 'No scoped review assigned in this ledger; existing probes/CI may still exist.',
  };
});
const boundaryLabels = {
  'first-party-tree': 'Project tree: source/build inputs plus separately counted documentation/metadata.',
  'dependency-tree': 'third_party path scope: includes project build integration and dependency bodies; not an ownership/license verdict.',
  archive: 'Historical archive path scope; excluded from first-party review claims.',
  reference: 'Reference path scope, including docs/archive/reference; excluded from first-party review claims.',
};
const boundaries = Object.keys(boundaryLabels).sort().map(id => {
  const files = paths.filter(file => boundaryFor(file) === id);
  const codeInputs = inputs.filter(file => file.boundary === id);
  return {
    id, description: boundaryLabels[id], trackedPathCount: files.length,
    inventoriedInputCount: codeInputs.length, nonInputCount: files.length - codeInputs.length,
    typeCounts: countBy(codeInputs, file => file.kind),
    buildDefinitionPaths: id === 'dependency-tree' ? codeInputs.filter(file => ['cmake', 'build-template', 'package-manifest'].includes(file.kind)).map(file => file.path) : [],
  };
});
const inventory = {
  schemaVersion: 1,
  provenance: {
    inputSet: 'Git index path list, current worktree content, plus the known generator bootstrap path only.',
    generatedOutputsExcluded: outputs,
    textHashRule: 'SHA-256 of text bytes after CRLF-to-LF normalization, without decoding/re-encoding or BOM removal. Binary assets hash raw bytes; symlinks hash their target text without following it.',
    fingerprintRule: 'SHA-256 of sorted path, kind, hashEncoding and content hash records separated by NUL/newline. No HEAD, branch, timestamp or absolute path.',
    groupingRule: 'Physical nearest first-party CMakeLists directory, with scripts/.github/docs-site overrides. NOT CMake parsing, target ownership, build reachability or test execution proof.',
    reviewRule: 'Manual evidence references are partial; generation never marks a module verified. Report freshness must be reviewed separately.',
    externalDependencyScope: 'Fetched/system dependency source, generated outputs, compiled artifacts and private drafts are outside this public tracked-path inventory; selected upstream versions/provenance need separate dependency evidence.',
  },
  codeFootprintSha256: footprint(inputs),
  firstPartyCodeFootprintSha256: footprint(firstParty),
  summary: {
    effectiveTrackedPaths: paths.length, inventoriedInputs: inputs.length, firstPartyInputs: firstParty.length,
    excludedBoundaryInputs: inputs.length - firstParty.length, nonInputPaths: nonInputs.length,
    firstPartyGroups: modules.length, reviewStatusCounts: { ...countBy(modules, module => module.reviewStatus), verified: 0 },
  },
  boundaries,
  partialReviews: reviews,
  evidenceReferences: ['docs/project/quality-audit.md', 'docs/project/core-wiring-investigation.md', 'docs/project/crypto-agility.md', 'docs/project/ci-status.md'],
  modules,
  excludedBoundaryInputs: inputs.filter(file => file.boundary !== 'first-party-tree'),
  nonInputPaths: nonInputs,
};

let page = '# Whole-codebase coverage catalog\n\n';
page += 'Generated from public Git-tracked source/build paths and their current worktree contents. The known inventory generator is included before `git add`; other untracked files and private/build trees are never scanned. The two generated outputs are excluded from both enumeration and fingerprinting, so committing them does not stale this catalog.\n\n';
page += `Code footprint: \`${inventory.codeFootprintSha256}\`.\n\n`;
page += 'Text hashes normalize CRLF to LF for Windows/Linux consistency; binary assets use raw bytes. Neither HEAD/branch nor timestamps/absolute paths enter the fingerprint. File hashes and exact membership are in `docs/project/codebase-inventory.json`.\n\n';
page += `The catalog accounts for **${paths.length} effective tracked paths**, **${inputs.length} source/build/asset inputs**, **${firstParty.length} first-party-tree inputs** and **${modules.length} static first-party groups**. It is not an audit completion percentage.\n\n`;
page += '## Scope boundaries\n\n| Path scope | All paths | Inventoried inputs | Other paths | Meaning |\n| --- | ---: | ---: | ---: | --- |\n';
for (const boundary of boundaries) page += `| ${boundary.id} | ${boundary.trackedPathCount} | ${boundary.inventoriedInputCount} | ${boundary.nonInputCount} | ${boundary.description} |\n`;
page += '\n`third_party/` contains both project build wrappers and dependency bodies. Build-definition paths are listed separately in JSON; folder placement does not establish authorship, license or active dependency selection. LIC-01/03 and the [dependency register](./third-party.md) still require manual provenance work. Archives/reference code and non-code paths are accounted for, not certified. Non-input files are enumerated by name only; keys, binary fixtures, backups, prose and placeholders are not read as source inputs.\n\n';
page += '## Review states and evidence\n\n- **Unreviewed:** no scoped review reference is assigned to this group in the ledger. Existing tests or prior work may exist.\n- **Partial:** selected structures/behaviors received the referenced review; not every file or the current fingerprint was reviewed.\n- **Verified:** none. Generation cannot establish review completion. Closure needs the scoped requirement, actual source/call path, meaningful behavior checks and exact CI evidence.\n\n';
page += 'The [three scoped core reviews](./core-wiring-investigation.md) are **partial**, not a whole-codebase audit. The [gap register](./quality-audit.md) owns findings and closure decisions; [crypto agility](./crypto-agility.md) and [CI evidence](./ci-status.md) record additional bounded work. A source read, a native probe, a passing test entry and a complete product workflow prove different things. Fetched/system dependency source, generated code, compiled artifacts and private drafts are outside this public tracked-path catalog; upstream selection/provenance needs separate evidence.\n\n';
page += '## Static module catalog\n\nGrouping follows the nearest physical first-party `CMakeLists.txt`, with explicit scripts, `.github` and docs-site groups. A child CMake target can compile sources outside its directory: these groups therefore do **not** prove target membership, active build reachability, absence of cycles or supported APIs. Counts include build/configuration and asset inputs, not only implementation files.\n\n';
page += '| Group | Inputs | Input types | Review state | Partial evidence |\n| --- | ---: | --- | --- | --- |\n';
for (const module of modules) {
  const kinds = Object.entries(module.typeCounts).map(([kind, count]) => `${kind}: ${count}`).join(', ');
  const attention = module.reviewReferences.length ? module.reviewReferences.join(', ') : '—';
  page += `| \`${module.id}\` | ${module.fileCount} | ${kinds} | ${module.reviewStatus} | ${attention} |\n`;
}
page += '\n## Remaining investigation waves\n\n1. Trace every declared module to actual targets, compiled sources and consumers; distinguish active, interface-only, orphaned and deferred code. Resolve dependency cycles and owner lifetimes using the real build graph, not this directory heuristic.\n2. Follow product workflows across CLI, compiler/planning, runtime/contracts, provider/network/session boundaries, storage and observation. Record request/result/action ownership and failure/restart behavior; do not certify modules from file counts.\n3. Test and reverify bounded repairs through actual consumers, installed library APIs and native Linux/Windows integration. Keep benchmark, packaging, telemetry and two-node MVP evidence separate.\n4. Reconcile in-scope RFC/spec requirements, provenance, versioning and remaining deferred surfaces. Update manual review extent and the gap register only from new evidence. Private security triage follows its separate reporting process.\n\n';
page += '## Regeneration and drift check\n\n```sh\nnode scripts/build-codebase-inventory.mjs\nnode scripts/build-codebase-inventory.mjs --check\n```\n\nRegenerate after tracked source/build additions or changes. `--check` compares both generated artifacts and fails on drift; it does not execute tests or grant review status. Unknown/non-source paths remain separately accounted for; add a source-kind rule when adopting a new source format. Inputs cover C/C++ headers, assembly, scripts, schemas, CMake/build templates, configuration, packaging and docs-site code/assets.\n';

const rendered = [JSON.stringify(inventory, null, 2) + '\n', page];
let stale = false;
for (let index = 0; index < outputs.length; index++) {
  const target = path.join(root, outputs[index]);
  if (check) {
    const current = await fs.readFile(target, 'utf8').catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (current?.replaceAll('\r\n', '\n') !== rendered[index]) {
      console.error(`Stale or missing inventory artifact: ${outputs[index]}`);
      stale = true;
    }
  } else {
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, rendered[index]);
  }
}
if (stale) process.exitCode = 1;
else console.log(`Codebase catalog ${check ? 'verified' : 'generated'}: ${firstParty.length} first-party inputs, ${modules.length} groups, ${inventory.summary.reviewStatusCounts.partial ?? 0} partial, 0 verified; ${inventory.codeFootprintSha256}`);
