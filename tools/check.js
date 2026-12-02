// Run before every deploy:  npm run check
// 1. Split check. Layers: core (loads with the page) < engine (three.js parts, loaded before any booth) < booths.
//    core may use engine names only inside functions that run after the engine loads, never in code that runs at
//    page load; engine may use core; a booth may use core, engine and itself. Anything else throws at runtime.
//    Also fails on a top-level name declared in two files.
// 2. Build stamp: writes one id (hash of all js/ files) into core's BUILD and every booth's guard, so a tab
//    left open across a deploy reloads instead of running a new booth file against an old core.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const acorn = require('acorn'), walk = require('acorn-walk');
const dir = path.join(__dirname, '..', 'js');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3));
const src = Object.fromEntries(files.map(f => [f, fs.readFileSync(path.join(dir, f + '.js'), 'utf8')]));

const names = p => !p ? [] : p.type === 'Identifier' ? [p.name] : p.type === 'ArrayPattern' ? p.elements.flatMap(names)
  : p.type === 'ObjectPattern' ? p.properties.flatMap(q => names(q.value || q.argument)) : p.type === 'AssignmentPattern' ? names(p.left)
  : p.type === 'RestElement' ? names(p.argument) : [];
const owner = {}, asts = {}, errors = [];
for (const f of files) {
  asts[f] = acorn.parse(src[f], { ecmaVersion: 2022 });
  for (const st of asts[f].body) {
    const dec = st.type === 'FunctionDeclaration' ? [st.id.name] : st.type === 'VariableDeclaration' ? st.declarations.flatMap(d => names(d.id)) : [];
    for (const n of dec) { if (owner[n] && owner[n] !== f) errors.push(`"${n}" is declared in both ${owner[n]}.js and ${f}.js`); owner[n] = f }
  }
}
// names a function or block declares for itself (params, local const/let/function) shadow the top-level ones
function localNames(node) {
  const out = new Set();
  walk.full(node, n => {
    if (/Function/.test(n.type)) { n.params.flatMap(names).forEach(x => out.add(x)); if (n.id && n !== node) out.add(n.id.name) }
    if (n.type === 'VariableDeclaration') n.declarations.flatMap(d => names(d.id)).forEach(x => out.add(x));
    if (n.type === 'CatchClause' && n.param) names(n.param).forEach(x => out.add(x));
  });
  return out;
}
for (const f of files) for (const st of asts[f].body) {
  const local = /Function|Variable/.test(st.type) ? localNames(st) : new Set();
  walk.fullAncestor(st, (node, _s, anc) => {
    if (node.type !== 'Identifier') return;
    const g = owner[node.name];
    if (!g || g === f || g === 'core' || local.has(node.name)) return;
    if (g === 'engine' && f !== 'core') return;
    if (g === 'engine' && anc.some(a => /Function/.test(a.type))) return;
    const par = anc[anc.length - 2];
    if (par && par.type === 'MemberExpression' && par.property === node && !par.computed) return;
    if (par && par.type === 'Property' && par.key === node && !par.computed && !par.shorthand) return;
    errors.push(`${f}.js uses "${node.name}" from ${g}.js${g === 'engine' ? ' at page load' : ''} (line ${src[f].slice(0, node.start).split('\n').length})`);
  });
}
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1) }

const CORE = /const BUILD='[^']*'/, GUARD = /BUILD!=='[^']*'/;
const blank = s => s.replace(CORE, "const BUILD=''").replace(GUARD, "BUILD!==''");
const id = crypto.createHash('sha1').update(files.map(f => blank(src[f])).join('\n')).digest('hex').slice(0, 10);
for (const f of files) {
  const re = f === 'core' ? CORE : GUARD;
  if (!re.test(src[f])) { console.error(`${f}.js has no build ${f === 'core' ? 'id' : 'guard'}`); process.exit(1) }
  const out = src[f].replace(re, f === 'core' ? `const BUILD='${id}'` : `BUILD!=='${id}'`);
  if (out !== src[f]) fs.writeFileSync(path.join(dir, f + '.js'), out);
}
console.log(`split OK (${files.length} files), build ${id}`);
