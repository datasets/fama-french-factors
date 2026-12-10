// Source: https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html
// Retrieved: 2026-12-10. Copyright 2026 Eugene F. Fama and Kenneth R. French.
// No explicit reuse licence stated; see archive/PROVENANCE.md. Offline build.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const manifest=JSON.parse(readFileSync('archive/manifest.json','utf8'));
for(const f of manifest.files){const b=readFileSync('archive/'+f.path);assert.equal(b.length,f.bytes);assert.equal(createHash('sha256').update(b).digest('hex'),f.sha256);}
const text=readFileSync('archive/F-F_Research_Data_Factors.csv','utf8');
assert(text.startsWith('This file was created using the 202610 CRSP database.'));
assert(text.includes('Copyright 2026 Eugene F. Fama and Kenneth R. French'));
// Match documented sentinel tokens before applying the strict data-number grammar.
function parseReturn(x: string): string {
 if(x==='-99.99'||x==='-999')return '';
 assert(/^-?\d+\.\d+$/.test(x),'Bad number '+x);
 assert(Number.isFinite(Number(x)));
 return x;
}
// Exercise the exceptional integer sentinel without relaxing real-value parsing.
assert.deepEqual(['-999','-99.99','0.00','-1.23'].map(parseReturn),['','','0.00','-1.23']);
assert.throws(()=>parseReturn('-998'),/Bad number/);
assert.throws(()=>parseReturn('garbage'),/Bad number/);
const monthly=[], annual=[];
let headers=0;
for(const line of text.split(/\r?\n/)){
 const cells=line.split(',').map(x=>x.trim());
 if(cells[0]==='' && cells[1]==='Mkt-RF'){assert.deepEqual(cells,['','Mkt-RF','SMB','HML','RF']);headers++;continue;}
 if(!/^\d{4}(\d{2})?$/.test(cells[0]))continue;
 assert.equal(cells.length,5);
 const key=cells[0];
 const vals=cells.slice(1).map(parseReturn);
 if(key.length===6){const year=+key.slice(0,4),month=+key.slice(4);assert(month>=1&&month<=12);monthly.push([`${year}-${key.slice(4)}-01`,...vals]);}
 else annual.push([key,...vals]);
}
assert.equal(headers,2);
assert.equal(monthly.length,1204);assert.equal(annual.length,99);
for(let i=0;i<monthly.length;i++){const n=1926*12+6+i;assert.equal(monthly[i][0],`${Math.floor(n/12)}-${String(n%12+1).padStart(2,'0')}-01`);}
for(let i=0;i<annual.length;i++)assert.equal(annual[i][0],String(1927+i));
assert.deepEqual(monthly[0],['1926-07-01','2.89','-2.42','-2.75','0.22']);
assert.deepEqual(annual.at(-1),['2025','13.33','-10.30','9.40','4.25']);
mkdirSync('data',{recursive:true});
for(const [name,rows,date] of [['monthly',monthly,'date'],['annual',annual,'year']]){
 assert.equal(new Set(rows.map(r=>r[0])).size,rows.length);
 writeFileSync(`data/factors-${name}.csv`,[[date,'market_excess_return_pct','smb_pct','hml_pct','risk_free_return_pct'],...rows].map(r=>r.join(',')).join('\n')+'\n');
}
console.log(JSON.stringify({monthly:monthly.length,annual:annual.length,missing:[...monthly,...annual].flat().filter(x=>x==='').length}));
