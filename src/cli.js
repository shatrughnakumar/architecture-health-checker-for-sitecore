#!/usr/bin/env node
import { scan } from './scanner.js';
import { render } from './reporters.js';
import fs from 'node:fs';
const help='Usage: sitecore-architecture-health-checker scan [app-directory] [--format console|json|html] [--output NEW_FILE] [--fail-on critical|high|medium|none]\nExit codes: 0 completed; 1 policy threshold exceeded; 2 input/scan error. Output files must not already exist.';
try {
 const args=process.argv.slice(2); if(!args.length||args[0]==='--help'){console.log(help);} else {
 if(args.shift()!=='scan')throw Error('Unknown command.');
 let root='.',format='console',output,threshold='none';if(args[0]&&!args[0].startsWith('--'))root=args.shift();
 while(args.length){const opt=args.shift(),v=args.shift();if(!v||v.startsWith('--'))throw Error('Missing option value.');if(opt==='--format')format=v;else if(opt==='--output')output=v;else if(opt==='--fail-on')threshold=v;else throw Error('Unknown option.');}
 if(!['console','json','html'].includes(format)||!['critical','high','medium','none'].includes(threshold))throw Error('Invalid format or severity.');
 const report=scan(root),result=render(report,format);if(output)fs.writeFileSync(output,result,{flag:'wx',mode:0o600});else process.stdout.write(result);
 const level={none:4,critical:3,high:2,medium:1};if(report.results.some(r=>r.status==='failed'&&level[r.severity]>=level[threshold]))process.exitCode=1;
 if(report.warnings.length)process.exitCode=2;
 }
}catch(e){console.error('Scan error: '+String(e.message).replace(/[\x00-\x1f\x7f]/g,'?'));console.error(help);process.exitCode=2;}
