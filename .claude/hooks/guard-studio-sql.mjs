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

// Tokenize in one left-to-right pass so a comment marker inside a string cannot hide a statement,
// and a string cannot hide inside a comment:
// - single-quoted literals (including E'...' with backslash escapes) become '' so their text never triggers a refusal;
// - -- and /* */ comments are dropped;
// - double-quoted identifiers are unquoted, so "vault"."secrets" is checked like vault.secrets;
// - dollar-quoted bodies are kept as code: a function that deletes is deletion code and is refused too.
function normalize(src) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    const next = src[i + 1];
    if (c === '-' && next === '-') {
      while (i < src.length && src[i] !== '\n') i++;
      out += ' ';
    } else if (c === '/' && next === '*') {
      let depth = 1;
      i += 2;
      while (i < src.length && depth > 0) {
        if (src[i] === '/' && src[i + 1] === '*') { depth++; i += 2; }
        else if (src[i] === '*' && src[i + 1] === '/') { depth--; i += 2; }
        else i++;
      }
      out += ' ';
    } else if (c === "'") {
      const escapes = /[eE]$/.test(out) && !/[A-Za-z0-9_][eE]$/.test(out);
      i++;
      while (i < src.length) {
        if (escapes && src[i] === '\\') { i += 2; continue; }
        if (src[i] === "'" && src[i + 1] === "'") { i += 2; continue; }
        if (src[i] === "'") { i++; break; }
        i++;
      }
      out += "''";
    } else if (c === '"') {
      i++;
      let ident = '';
      while (i < src.length) {
        if (src[i] === '"' && src[i + 1] === '"') { ident += '"'; i += 2; continue; }
        if (src[i] === '"') { i++; break; }
        ident += src[i++];
      }
      out += ident;
    } else {
      out += c;
      i++;
    }
  }
  return out.toLowerCase();
}

const code = normalize(sql);

const rules = [
  [/\bdelete\s+from\b/, 'DELETE'],
  [/\btruncate\b/, 'TRUNCATE'],
  [/\bdrop\s+(table|schema|view|materialized\s+view|function|procedure|trigger|policy|index|type|sequence|extension|role|database)\b/, 'DROP'],
  [/\bgrant\b[^;]*\bdelete\b/, 'GRANT DELETE'],
  [/\bvault\s*\./, 'the reserved vault schema'],
];

const hits = rules.filter(([re]) => re.test(code)).map(([, name]) => name);

// Structure changes go through named migrations only. Temporary tables are working space, not structure.
const isExecuteSql = String(payload?.tool_name ?? '').endsWith('execute_sql');
const ddl = /\b(create|alter)\s+(or\s+replace\s+)?(table|schema|view|materialized\s+view|function|procedure|trigger|policy|index|type|sequence|extension|role)\b/;
if (hits.length === 0 && isExecuteSql && ddl.test(code) && !/\bcreate\s+temp(orary)?\s+table\b/.test(code)) {
  process.stderr.write(
    'Refused by .claude/hooks/guard-studio-sql.mjs: structure changes (CREATE or ALTER) go through apply_migration ' +
    'with an idempotent, snake_case, wave-prefixed name, not execute_sql. Re-send this as a named migration.\n'
  );
  process.exit(2);
}
if (hits.length === 0) process.exit(0);

process.stderr.write(
  `Refused by .claude/hooks/guard-studio-sql.mjs: this statement uses ${hits.join(', ')}. ` +
  'The studio database never deletes and the vault schema is reserved. ' +
  'Do not rewrite the statement to get around this. Tell the owner the exact statement and why it is needed.\n'
);
process.exit(2);
