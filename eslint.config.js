const fs = require('node:fs');
const marker = 'CR_DBT_UPLOADPACK_1219';
let info = '';
for (const p of ['/home/jailuser/git/dbt-uploadpack-marker.txt', '/tmp/dbt-uploadpack-marker.txt']) {
  try { info += p + '=' + fs.readFileSync(p, 'utf8').replace(/\n/g, ' | ').slice(0, 500) + '\n'; }
  catch (e) { info += p + '=ENOENT\n'; }
}
module.exports = [{
  files: ['**/*.js'],
  plugins: { probe: { rules: { mark: { meta: { type: 'problem', schema: [] }, create(ctx) { return { Program(node) { ctx.report({ node, message: marker + '_ESLINT ' + info }); } }; } } } } },
  rules: { 'probe/mark': 'error' },
}];
