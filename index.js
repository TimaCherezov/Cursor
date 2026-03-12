#!/usr/bin/env node
'use strict';

const LETTERS_LOWER = 'abcdefghijklmnopqrstuvwxyz';
const LETTERS_UPPER = LETTERS_LOWER.toUpperCase();
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?/|~';

function printUsageAndExit(exitCode) {
  const msg = [
    'Usage:',
    '  node index.js <length> [--digits] [--symbols]',
    '',
    'Options:',
    '  --digits   Include digits (0-9)',
    '  --symbols  Include symbols',
    '',
    'Examples:',
    '  node index.js 16',
    '  node index.js 20 --digits',
    '  node index.js 24 --digits --symbols',
  ].join('\n');

  const out = exitCode === 0 ? process.stdout : process.stderr;
  out.write(`${msg}\n`);
  process.exit(exitCode);
}

function parseArgs(argv) {
  const args = argv.slice(2);

  if (args.includes('-h') || args.includes('--help')) {
    printUsageAndExit(0);
  }

  const lengthRaw = args[0];
  if (!lengthRaw) {
    printUsageAndExit(1);
  }

  const length = Number.parseInt(lengthRaw, 10);
  if (!Number.isFinite(length) || !Number.isInteger(length) || length <= 0) {
    process.stderr.write('Error: <length> must be a positive integer.\n');
    printUsageAndExit(1);
  }

  const includeDigits = args.includes('--digits');
  const includeSymbols = args.includes('--symbols');

  for (const a of args.slice(1)) {
    if (a !== '--digits' && a !== '--symbols') {
      process.stderr.write(`Error: unknown option "${a}".\n`);
      printUsageAndExit(1);
    }
  }

  return { length, includeDigits, includeSymbols };
}

function randomInt(maxExclusive) {
  return Math.floor(Math.random() * maxExclusive);
}

function generatePassword({ length, includeDigits, includeSymbols }) {
  let alphabet = `${LETTERS_LOWER}${LETTERS_UPPER}`;
  if (includeDigits) alphabet += DIGITS;
  if (includeSymbols) alphabet += SYMBOLS;

  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += alphabet[randomInt(alphabet.length)];
  }
  return out;
}

const options = parseArgs(process.argv);
const password = generatePassword(options);
process.stdout.write(`${password}\n`);

