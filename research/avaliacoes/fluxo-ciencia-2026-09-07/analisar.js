// research-meta
// id: research.avaliacoes.fluxo-ciencia-2026-09-07.analisar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";
// Le o snapshot; nao consulta o estado operacional vivo nem modifica arquivos.
const fs=require('node:fs'),path=require('node:path');
const a=JSON.parse(fs.readFileSync(path.join(__dirname,'medidas.json'),'utf8').replace(/^\uFEFF/,''));
const count=(xs,f)=>xs.reduce((m,x)=>{const k=f(x);m[k]=(m[k]||0)+1;return m;},{});
const terminal=t=>['concluida','falhou','cancelada'].includes(t.status);
const recentes=a.tarefas.filter(t=>Date.parse(t.created)>=Date.parse('2026-08-31T00:00:00-03:00'));
const ev=a.tarefas.flatMap(t=>t.events.map(e=>({id:t.id,...e})));
const atuais=a.tarefas.filter(t=>!terminal(t));
const labs=a.labs.filter(l=>['aberta','em_curso'].includes(l.estado_lab)).map(l=>({id:l.id,tarefas_vivas:atuais.filter(t=>t.lab===l.id).map(t=>t.id)}));
const caso=id=>{const t=a.tarefas.find(t=>t.id===id);return {id,status:t.status,classe:t.classe,lab:t.lab,objetivo:t.objective,eventos:t.events.length,entregas:t.events.filter(e=>e.payload?.estado_destino==='resultado_entregue').length,devolucoes:t.events.filter(e=>e.payload?.estado_destino==='devolvida').length,tentativas_registradas:t.attempts.length,criada:t.created,atualizada:t.atualizado_em};};
const falhas=a.tarefas.filter(t=>t.status==='falhou');
const porPeriodo=a.periodos.map(p=>({inicio:p.inicio,criadas:p.criadas,terminais:p.terminais,saldo:p.criadas-p.terminais,op_criadas:p.op_criadas,devolucoes:p.transicoes.devolvida||0,entregas:p.transicoes.resultado_entregue||0}));
const saida={snapshot:a.capturado_em,totais:{tarefas:a.tarefas.length,classes:a.classes,estados:count(a.tarefas,t=>t.status),oportunidades:count(a.oportunidades,o=>o.tipo),oportunidades_estados:count(a.oportunidades,o=>o.estado),revisoes:count(a.revisoes,o=>o.estado+'/'+o.severidade),transicoes_devolvida:ev.filter(e=>e.payload?.estado_destino==='devolvida').length,tarefas_devolvidas:new Set(ev.filter(e=>e.payload?.estado_destino==='devolvida').map(e=>e.id)).size},periodos:porPeriodo,desde_31ago:{criadas:recentes.length,terminais:a.periodos.slice(3).reduce((s,p)=>s+p.terminais,0),saldo:a.periodos.slice(3).reduce((s,p)=>s+p.criadas-p.terminais,0)},rotulos:{pesquisa:a.tarefas.filter(t=>t.classe==='pesquisa').length,sem_lab:a.pesquisa_sem_lab.length,origens:a.pesquisa_origem},falhas:{total:falhas.length,sem_lab:falhas.filter(t=>!t.lab).length,nao_absorvidas_oficial:a.oficial.falhas.nao_absorvidas_pelo_lab.length},labs_abertos:labs,planejamento:{candidatas:count(a.planejamento.candidatas,o=>o.tipo),primeira_pesquisa_posicao:a.planejamento.candidatas.findIndex(o=>o.tipo==='pesquisa')+1,regra_vazio:a.planejamento.regra_do_vazio,congelamento:a.congelamento,nota_teto:'Infinity foi serializado como null em medidas.json; conferir TETO_PADRAO em planejar.js. Nao e zero.'},pulso:a.oficial.pulso,casos:['T-077','T-108','T-109','T-148','T-149','T-159','T-168','T-169','T-129','T-132','T-136','T-137','T-140','T-142','T-144','T-145'].map(caso),espera:a.oficial.vazao.espera_por_estado,paradas_72h:a.oficial.vazao.paradas.filter(t=>t.horas>72).length};
console.log(JSON.stringify(saida,null,2));
