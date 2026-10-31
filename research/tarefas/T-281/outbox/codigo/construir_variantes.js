// research-meta
// id: research.tarefas.T-281.codigo.construir-variantes
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
"use strict";
function main() {
// Uso (da raiz do repositorio): node construir_variantes.js <diretorioScratch>
// Constroi FORA da arvore final quatro copias de research/ferramentas com revisao-critica.js defeituoso:
// A = cache fixo por raiz (sem invalidacao); B = ignora a assinatura (nao ve alteracao);
// C = ignora arquivo novo apos a primeira varredura (nao ve criacao); E = sem a janela racy.
const fs=require("fs"),path=require("path");const S=process.argv[2];
const src=fs.readFileSync("research/ferramentas/revisao-critica.js","utf8");
const V={
A:[["  const chave = path.resolve(raiz);\n","  const chave = path.resolve(raiz);\n  if (FIXO.has(chave)) return structuredClone(FIXO.get(chave));\n"],["  INDICE.set(chave, atual);\n  return achados;","  INDICE.set(chave, atual);\n  FIXO.set(chave, achados);\n  return achados;"],["const INDICE = new Map();","const INDICE = new Map();\nconst FIXO = new Map();"]],
B:[["if (mesmaAssinatura(previo, st)) entrada = previo;","entrada = previo;"]],
C:[["    const previo = anterior.get(arquivo);\n","    const previo = anterior.get(arquivo);\n    if (!previo && anterior.size > 0) continue;\n"]],
E:[["if (previo && !previo.racy) {","if (previo) {"]],
};
for(const [n,subs] of Object.entries(V)){let t=src;for(const [a,b] of subs){if(!t.includes(a))throw new Error(n+" ancora "+a);t=t.replace(a,b);}
const d=path.join(S,"var"+n,"ferramentas");fs.rmSync(path.join(S,"var"+n),{recursive:true,force:true});fs.cpSync("research/ferramentas",d,{recursive:true});fs.writeFileSync(path.join(d,"revisao-critica.js"),t);}
}

if (require.main === module) main();
module.exports = { main };
