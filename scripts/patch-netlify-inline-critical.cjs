#!/usr/bin/env node
'use strict';

/*
 * netlify-plugin-inline-critical-css ships inline-critical@8.0.0, whose
 * querySelector() flatten helper does not flatten the selector array. Passing
 * an array turns into a leading comma, which jsdom 16.7 resolves to <html>,
 * and inserting <style> there throws:
 *
 *   HierarchyRequestError: Invalid insertion of STYLE node in #document node.
 *
 * Netlify installs UI plugins under .netlify/plugins before running the build
 * command, so patch the installed copy after npm ci and before the plugin's
 * onPostBuild hook runs. Local builds do not have .netlify/plugins and skip.
 */

const fs = require('fs');
const path = require('path');

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const pluginRoot = path.join(root, '.netlify', 'plugins');
const pluginPackage = path.join(pluginRoot, 'node_modules', 'netlify-plugin-inline-critical-css');
const candidates = [
  path.join(pluginRoot, 'node_modules', 'inline-critical', 'src', 'dom.js'),
  path.join(pluginPackage, 'node_modules', 'inline-critical', 'src', 'dom.js'),
];

const resolveInstalled = function () {
  for (const base of [pluginRoot, pluginPackage, path.join(root, 'node_modules')]) {
    try {
      const file = require.resolve('inline-critical/src/dom.js', { paths: [base] });
      if (fs.existsSync(file)) {
        return file;
      }
    } catch {
      // Try the next possible install location.
    }
  }

  return candidates.find((file) => fs.existsSync(file));
};

const target = resolveInstalled();

if (!target) {
  if (!fs.existsSync(pluginPackage)) {
    console.log('[netlify] inline-critical-css plugin not installed; skipping patch');
    process.exit(0);
  }

  console.error('[netlify] inline-critical-css is installed but inline-critical/src/dom.js was not found');
  process.exit(1);
}

const source = fs.readFileSync(target, 'utf8');
const broken = 'return array.reduce((a, b) => [...a, b], []);';
const patched = 'return array.flat(Infinity);';

if (source.includes(patched)) {
  console.log('[netlify] inline-critical already patched');
  process.exit(0);
}

if (!source.includes(broken)) {
  console.error('[netlify] inline-critical/src/dom.js does not match the expected 8.0.0 source');
  process.exit(1);
}

fs.writeFileSync(target, source.replace(broken, patched));
console.log('[netlify] patched inline-critical flatten() before the critical CSS plugin runs');
