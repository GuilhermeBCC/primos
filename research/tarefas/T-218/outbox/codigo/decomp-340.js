/* research-meta
id: T-218.outbox.codigo.decomp-340
tipo_documento: operacao.script
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
criado_em: 2026-10-05
*/
// T-218: decompoe as 340 linhas inteiras divergentes (validada) por valorIgual/linhaIgual/nulo, no pino 03af18d1.
// Uso: node research/tarefas/T-218/outbox/codigo/decomp-340.js "$(pwd)"
const {execFileSync}=require('child_process');const path=require('path');
function decompor(ROOT){const P='03af18d1529443b5eaaf6c298e8ab193a7c4f71c';
const {transcrever}=require(path.join(ROOT,'research/tarefas/T-218/bundle/arquivos/research/ferramentas/preparar-linhagem.js'));
const b=(c)=>execFileSync('git',['cat-file','blob',P+':'+c],{cwd:ROOT,maxBuffer:1<<28}).toString('utf8');
const prop=b('research/migracao/propriedade.md');
const rows=prop.split(/\r?\n/).filter(l=>l.startsWith('|')).map(l=>l.split('|').slice(1,-1).map(x=>x.trim())).filter(c=>c[3]==='validada');
const NEG='> - **nenhum rotulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto e sobre a varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao prevista, e a leitura cabe a fase `migrada`.';
const cnt={};
for(const c of rows){const t=b(c[2]);const linha=t.split('\n').find(l=>/^> - \*\*o original declara:\*\*/.test(l));const v=linha.replace(/^> - \*\*o original declara:\*\*\s*/,'').trim();
 const a=transcrever(b(c[4]));const fmt=a.length?a.map(d=>`*"${d}"*`).join(' · '):'nada sobre status ou rigor';const viva=a.length?`> - **o original declara:** ${fmt}`:NEG;
 const k=`valorIgual=${v===fmt} linhaIgual=${linha===viva} nulo=${/^nada sobre status ou rigor\.?$/i.test(v)}`;cnt[k]=(cnt[k]||[]);cnt[k].push(c[0]);
 if(v!==fmt && a.length===0) console.log("valor diverge e scanner vivo nada acha:",c[0],JSON.stringify(v));}
for(const k in cnt)console.log(k,cnt[k].length, cnt[k].length<4?cnt[k].join(','):'');
return cnt;}
module.exports={decompor};
if(require.main===module)decompor(process.argv[2]);
