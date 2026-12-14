#!/usr/bin/env node
// PreToolUse guard for Supabase SQL and migrations (never-delete, reserved vault schema).
// Reads the hook payload on stdin. Exit 2 refuses the call and shows the reason to Claude.
// A refused statement goes to the owner; it is never rewritten to get past this check.
import { readFileSync } from 'node:fs';

let payload;
try {
  payload = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0); // not a payload we understand: let Claude Code's own handling apply
}

const input = payload?.tool_input ?? {};
const sql = String(input.query ?? '');
if (!sql) process.exit(0);

// Strip comments and single-quoted literals so text inside strings does not trigger a refusal.
// Dollar-quoted bodies are kept on purpose: a function that deletes is deletion code and is refused too.
const code = sql
  .replace(/--[^\n]*/g, ' ')
  .replace(/\/\*[\s\S]*?\*\//g, ' ')
  .replace(/'(?:[^']|'')*'/g, "''")
  .toLowerCase();

const rules = [
  [/\bdelete\s+from\b/, 'DELETE'],
  [/\btruncate\b/, 'TRUNCATE'],
  [/\bdrop\s+(table|schema|view|materialized\s+view|function|procedure|trigger|policy|index|type|sequence|extension|role|database)\b/, 'DROP'],
  [/\bgrant\b[^;]*\bdelete\b/, 'GRANT DELETE'],
  [/\bvault\s*\./, 'the reserved vault schema'],
];

const hits = rules.filter(([re]) => re.test(code)).map(([, name]) => name);
if (hits.length === 0) process.exit(0);

process.stderr.write(
  `Refused by .claude/hooks/guard-studio-sql.mjs: this statement uses ${hits.join(', ')}. ` +
  'The studio database never deletes and the vault schema is reserved. ' +
  'Do not rewrite the statement to get around this. Tell the owner the exact statement and why it is needed.\n'
);
process.exit(2);
