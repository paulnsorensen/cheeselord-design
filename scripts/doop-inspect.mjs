#!/usr/bin/env node
// Run `doop inspect` on every frame of the linked Doop canvas and fail on any
// layout problem that scripts/doop-inspect-allow.json does not list.
//
// `doop inspect --fail-on-problems` cannot skip a deliberate problem, so this
// script reads the JSON report instead and filters it against a reviewed
// allowlist. It inspects by frame id, so it needs no `doop pull` state; it does
// need the committed .doop/config.json, so run it from the repository root.
//
// Usage: DOOP_API_KEY=dpk_... node scripts/doop-inspect.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const CLI = ['-y', '@doop-design/cli@0.15.0'];
const ALLOW = new URL('./doop-inspect-allow.json', import.meta.url);

function fail(message) {
  console.error(`::error::${message}`);
  process.exit(1);
}

// The CLI prints {ok, data} or {ok:false, error, hint} on stdout, and exits
// non-zero on failure, so read stdout from the thrown error too.
function doop(...args) {
  const command = `doop ${args.join(' ')}`;
  let out;
  try {
    out = execFileSync('npx', [...CLI, ...args, '--json'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'inherit'],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (err) {
    out = err.stdout ?? '';
    if (!out) fail(`${command} failed: ${err.message}`);
  }
  let reply;
  try {
    reply = JSON.parse(out);
  } catch {
    fail(`${command} did not print JSON: ${out.slice(0, 500)}`);
  }
  if (!reply.ok) fail(`${command} failed: ${reply.error ?? 'unknown error'}${reply.hint ? ` (${reply.hint})` : ''}`);
  return reply.data;
}

const allow = JSON.parse(readFileSync(ALLOW, 'utf8'));
const allowed = (frame, p) =>
  allow.some((a) => a.frame === frame && a.type === p.type && a.selector === p.selector && (a.other ?? null) === (p.other ?? null));

const { canvas, frames } = doop('frames');
if (!Array.isArray(frames) || frames.length === 0) fail(`doop frames returned no frames for canvas ${canvas?.id ?? '?'}`);
console.log(`canvas "${canvas.name}" (${canvas.id}): ${frames.length} frames`);

let failures = 0;
for (const frame of frames) {
  const { problems } = doop('inspect', frame.id);
  if (!Array.isArray(problems)) fail(`doop inspect ${frame.id} (${frame.name}) returned no problems list`);
  const open = problems.filter((p) => !allowed(frame.name, p));
  const skipped = problems.length - open.length;
  console.log(`${open.length ? 'FAIL' : 'ok  '} ${frame.name}: ${open.length} problems${skipped ? `, ${skipped} allowed` : ''}`);
  for (const p of open) console.log(`     ${p.type} ${p.selector}${p.other ? ` / ${p.other}` : ''}: ${p.detail ?? ''}`);
  failures += open.length;
}

if (failures) fail(`doop inspect found ${failures} layout problems. Fix the frame, or add a deliberate one to scripts/doop-inspect-allow.json with a reason.`);