// research-meta
// id: research.tarefas.T-208.outbox.codigo.sonda-par-xy
// tipo_documento: evidencia.codigo
// estado_documental: final
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
"use strict";
// Par X/Y sem asercao: imprime quem ficou com a lease e a ordem de Y. Vivo: node <este>; copia: T208_USE_COPY=1 node --require ./research/tarefas/T-208/outbox/codigo/usar-copia.js <este>
const fs=require("fs"),os=require("os"),path=require("path");
const R=path.resolve(__dirname,"../../../..");
const {entregar}=require(R+"/tarefas/T-208/outbox/codigo/lease-abertura.test.js");
const {despertar}=require(R+"/ferramentas/despertar.js");
const {readTask,diretorioLeaseVeredito}=require(R+"/ferramentas/tarefas.js");
const {readLease}=require(R+"/ferramentas/lease.js");
async function sondar(){const raiz=fs.mkdtempSync(path.join(os.tmpdir(),"t208s-"));const root=path.join(raiz,"tarefas");
await entregar(root,"T-880","x","executor-880");
const x=await despertar({root,ator:"critico-x",reservar:true});
const y=await despertar({root,ator:"critico-y",reservar:true});
const st=readTask(root,"T-880").state;const l=readLease(diretorioLeaseVeredito(path.join(root,"T-880"),st.status,st.updatedAt));
console.log(JSON.stringify({copia:process.env.T208_USE_COPY==="1",estado:st.status,x_token:!!x.ordem.lease_veredito_token,y_tarefa:y.ordem&&y.ordem.tarefa,y_papel:y.ordem&&y.ordem.papel,y_token:!!(y.ordem&&y.ordem.lease_veredito_token),owner:l&&l.owner}));
fs.rmSync(raiz,{recursive:true,force:true});}
module.exports={sondar};
if(require.main===module) sondar();
