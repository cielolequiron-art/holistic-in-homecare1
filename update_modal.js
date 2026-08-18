const fs = require('fs');

let content = fs.readFileSync('src/components/StaffPoliciesPortal.tsx', 'utf8');

const targetStr = `              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-slate-900 text-sm font-serif">Document Overview</h4>`;

const replacementStr = `              {selectedPolicy.url && (
                <a href={selectedPolicy.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl border border-emerald-200 hover:bg-emerald-100 transition-colors">
                  <Printer className="w-4 h-4" /> Open Attached File
                </a>
              )}

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-slate-900 text-sm font-serif">Document Overview</h4>`;

content = content.replace(targetStr, replacementStr);
fs.writeFileSync('src/components/StaffPoliciesPortal.tsx', content);
