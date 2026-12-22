// Narrow, visible acknowledgement of this package's recorded source terms.
// Policy: https://github.com/datasets/factory/blob/main/raw/2026-12-04-closed-sources-ok.md
// Factory AGENTS.md Decision rights: record actual terms; no invented open licence.
import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
const checker=process.argv[2];
if(!checker)throw new Error('Usage: node scripts/check.mjs /path/to/dataset-check.mjs [--prepublish]');
const pkg=JSON.parse(readFileSync('datapackage.json','utf8'));
if(pkg.name!=='fama-french-factors'||pkg.licenses.length!==1||pkg.licenses[0].name!=='No licence stated'||pkg.licenses[0].path!=='https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html')throw new Error('Source-terms exception metadata changed; review policy again');
const run=spawnSync(process.execPath,[checker,'.','--new','--json',...process.argv.slice(3)],{encoding:'utf8'});
if(run.stderr)process.stderr.write(run.stderr);
if(run.error)throw run.error;
let report;try{report=JSON.parse(run.stdout);}catch{process.stdout.write(run.stdout);process.exit(1);}
// Matched without the list of open licences, which grows over time
const allowed=e=>e.startsWith('licence "No licence stated" is not on the open allowlist');
process.stdout.write(JSON.stringify(report,null,2)+'\n');
const rejected=report.errors.filter(e=>!allowed(e));
if(![0,1].includes(run.status)||rejected.length)process.exit(1);
if(report.errors.some(allowed))console.log('ACKNOWLEDGED SOURCE-TERMS EXCEPTION: no open licence claimed; Factory recorded-terms decision applies. Original rule-3 finding retained above.');
console.log('PASS: zero unacknowledged errors.');
