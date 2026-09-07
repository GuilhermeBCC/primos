// research-meta
// id: research.avaliacoes.fluxo-ciencia-2026-09-07.medir
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";
// Executar da raiz: node research/avaliacoes/fluxo-ciencia-2026-09-07/medir.js
// Somente leitura; JSON em stdout. Nao reserva ordens, nem emite oportunidades.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const base = path.resolve(__dirname, '../../..');
const req = f => require(path.join(base, 'research/ferramentas', f));
const {listTasks, readTask} = req('tarefas');
const {parseMarkdownFile} = req('metadata');
const r = req('retrospectiva');
const now = new Date().toISOString();
const terminal = new Set(['concluida','falhou','cancelada']);
const count = (xs, f) => xs.reduce((a,x) => {const k=f(x);a[k]=(a[k]||0)+1;return a;},{});
const hashes = {};
function read(p) { const b=fs.readFileSync(path.join(base,p));hashes[p]=crypto.createHash('sha256').update(b).digest('hex');return b.toString('utf8'); }
function docs(dir) {return fs.readdirSync(path.join(base,dir)).filter(n=>n.endsWith('.md')&&!n.endsWith('.log.md')).map(n=>{const p=dir+'/'+n;const text=read(p);return {path:p,text,...parseMarkdownFile(path.join(base,p)).metadata};});}
const ops = docs('research/oportunidades').filter(o=>o.tipo_documento==='investigacao.oportunidade');
const revisions = docs('research/revisoes');
const tasks = listTasks('research/tarefas').map(t=>{
 const p='research/tarefas/'+t.id, text=read(p+'/tarefa.md'), z=readTask('research/tarefas',t.id);
 const eventFiles=fs.readdirSync(path.join(base,p,'eventos')).filter(f=>f.endsWith('.md')||f.endsWith('.json'));
 for(const f of eventFiles) read(p+'/eventos/'+f);
 const origin=text.match(/Oportunidade de origem:[^\n]*\((OP-\d+)\)/)?.[1]||null;
 let attempts=[];if(fs.existsSync(path.join(base,p,'tentativas.jsonl'))) attempts=read(p+'/tentativas.jsonl').trim().split(/\r?\n/).filter(Boolean).map(JSON.parse);
 return {...t,origin,originType:ops.find(o=>o.id===origin)?.tipo||null,created:z.events[0]?.at,objective:text.split('## Objetivo')[1]?.split('## Instrucoes')[0]?.trim(),events:z.events,attempts};
});
const days = ['2026-08-10','2026-08-17','2026-08-24','2026-08-31','2026-09-07','2026-09-08'];
const periods=days.slice(0,-1).map((d,i)=>{
 const lo=Date.parse(d+'T00:00:00-03:00'),hi=Math.min(Date.parse(days[i+1]+'T00:00:00-03:00'),Date.parse(now));
 const within=at=>Date.parse(at)>=lo&&Date.parse(at)<hi;
 const created=tasks.filter(t=>within(t.created));
 const ended=tasks.filter(t=>terminal.has(t.status)&&within(t.events.at(-1).at));
 const ev=tasks.flatMap(t=>t.events.filter(e=>within(e.at)).map(e=>({id:t.id,classe:t.classe||'sem_classe',...e})));
 return {inicio:d,fim_exclusivo:new Date(hi).toISOString(),criadas:created.length,criadas_classe:count(created,t=>t.classe||'sem_classe'),terminais:ended.length,terminais_classe:count(ended,t=>t.classe||'sem_classe'),ids_terminais:ended.map(t=>t.id),transicoes:count(ev,e=>e.payload?.estado_destino||e.type),op_criadas:count(ops.filter(o=>within(o.criado_em.length===10?o.criado_em+'T00:00:00-03:00':o.criado_em)),o=>o.tipo)};
});
const m=r.medir({agora:now});
const plan=req('planejar').planejar({ator:'avaliacao-arquitetura-somente-leitura'});
const labs=req('labs').ler();
const reviews= revisions.filter(x=>x.tipo_documento==='avaliacao.revisao_critica');
const out={capturado_em:now,limites:['Classes e origens sao as atuais; nao reconstituem reescopos historicos.','Tentativas nao sao inventario completo de despachos.','Horas entre eventos sao residencia, nao esforco.','Pulso oficial e proxy operacional; classificacao semantica requer leitura.'],periodos:periods,oficial:m,planejamento:{...plan,candidatas:plan.candidatas.map(o=>({id:o.id,tipo:o.tipo,classe:o.classe_triagem})),recusadas:plan.recusadas},congelamento:req('despertar').congelamentoPesquisaAtivo('research/tarefas'),prioridade:req('despertar').PRIORIDADE,classes:count(tasks,t=>t.classe||'sem_classe'),pesquisa_origem:count(tasks.filter(t=>t.classe==='pesquisa'),t=>t.originType||'origem_nao_reconhecida'),pesquisa_sem_lab:tasks.filter(t=>t.classe==='pesquisa'&&!t.lab).map(t=>t.id),oportunidades:ops.map(({text,...o})=>o),revisoes:reviews.map(({text,...o})=>o),labs,tarefas:tasks,hashes};
console.log(JSON.stringify(out,null,2));
