---
id: RC-T-226
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-226
ator: critico-T226-s1
severidade: menor
estado: aberta
origem: T-226
criado_em: 2026-10-10T10:50:04-03:00
atualizado_em: 2026-10-10T10:50:04-03:00
---

# RC-T-226 — T-226 sobrevive: ponte K_crit(B) = j(P_pi(B)) - 1 exata e reconferida por forca bruta k<=8; leitura h(25)=258 de Ziller Tab. 2 alinhada; achados menores de redacao

## Contrato e execução

**Prometido** (critério de morte do front matter de `tarefa.md`, pós-reescopo `OP-882`): ler no
corpo Hajdu–Saradha, Ziller e Costello–Watts; falha se nenhuma publicar j(P_25) ou h(25); se
j(P_25) − 1 = 257, a hipótese aberta do lab perde precedência; < 257, defeito do CP-SAT; > 257,
compatível e não fechado.

**Entregue** (`RES-T-226`): Ziller 2019 (arXiv:1903.11973v2) Tabela 2, linha 544 do integral,
`25 97 113 258 258`; corroborado por Ziller–Morack 2017 (arXiv:1611.03310v2) Tabela 1, l.1323,
`25 97 258 128 4`; ponte K_crit(B) = j(P_π(B)) − 1 demonstrada no §3; ramo "perde precedência";
razão (h(k) − 1)/k² de 0.5833 (k = 6) a 0.2939 (k = 54).

**Lacuna:** nenhuma que mude o ramo. As ressalvas abaixo são de redação.

**Divergência Instruções × front matter.** A seção `## Instrucoes` de `tarefa.md` ainda traz o ramo
antigo "j(P_25) − 1 != 257 → defeito"; o front matter traz o critério reescopado. Para o ramo que se
aplicou (= 257) as duas redações são **idênticas**, então a escolha do executor não altera o
veredito. E o reescopo não foi reinterpretação depois de ver o dado: pelos campos `ocorrido_em`
(`grep -E "^(tipo_evento|ocorrido_em)" research/tarefas/T-226/eventos/*.md`), o reescopo é o evento
000004 (2026-10-09T22:47:33Z, ator `diretor-T226-s1`) e a primeira transição do executor é o evento
000006 (22:51:25Z). Seguir o front matter é aceitável no eixo de mérito; a seção de Instruções
desatualizada é assunto de conformidade.

## Achados

**A1 — `menor`. "O CP-SAT reproduz, de forma independente" (§4) é mais forte que a evidência.**
O código e a solução do CP-SAT do lab não estão no bundle (a tabela de fontes de
`bundle/prova-contexto.md` não os lista) e não foram inspecionados; o que existe é o **relato** de
Bacias §14 (l.604–605). O ramo não depende disso — depende da tabela publicada. *Menor conserto:*
"o relato do lab (K = 257 SAT, K = 258 TIMEOUT) é compatível com a tabela publicada; a codificação
CP-SAT não foi auditada".

**A2 — `menor`. "Publicado" cobre dois pré-prints de arXiv.** As duas fontes que dão o 258 foram
lidas como arXiv (1903.11973v2 e 1611.03310v2); a fonte arbitrada (Hagedorn 2009, Math. Comp.) não
foi lida. Para precedência basta texto público datado, então o ramo fica de pé; mas "valor
publicado" deveria dizer "publicado em pré-print arXiv". *Menor conserto:* a qualificação numa
linha do §2 e do §4.

**A3 — `menor`. A ponte do §3 vale para a definição escrita de Bacias §2, não para o código do
lab.** A demonstração está correta (conferida abaixo), mas o "K_crit(97) ≥ 257" do lab é medido pelo
CP-SAT; se a codificação divergisse de §2 (janela de K+1 posições, exclusão de p = 2), o SAT em 257
seria outro objeto. Não há indício disso — um SAT em 257 numa janela maior **contradiria** a tabela,
e a entrega não tem como saber —, mas a entrega deveria nomear que a ponte é com a definição
escrita. *Menor conserto:* uma frase no §3.

Nenhum achado `maior` ou `bloqueante`.

## Ataques pedidos, um a um

**(1) A equivalência K_crit(B) = j(P_π(B)) − 1 é exata?** Sim. Lendo Bacias §2 (l.30–80 da cópia
congelada): uma fase φ_p ∈ {0,…,p−1} para **cada** primo p ≤ B (inclui p = 2), janela {0,…,K−1}
(K posições), cobertura C(t) ≥ 1. Ziller Def. 1.1 (extrato ZIL, integral l.49):
j(n) = min{m | ∀a ∃x ∈ {1,…,m}: a + x ⊥ n}, logo j − 1 é o maior bloco sem coprimo, como
Ziller–Morack dizem por extenso (integral l.38–39). Def. 1.2 (integral l.67): h(k) = j(p_k#), com
todos os primos ≤ p_k — não há j\*, deslocamento de índice nem exclusão de primos pequenos. Os
passos 1 e 2 do §3 conferem (X + t ≡ t − φ_p ≡ 0; φ_p ≡ −(a+1) cobre t quando p | a+1+t).

Conferência independente, por força bruta dos dois lados, cada um pela própria definição — script
do revisor reproduzido integralmente abaixo (`node ponte.js`, Node, 2026-10-10):

```
k=1 p_k=2 j(P_k)=2 K_crit=1 ponte=OK
k=2 p_k=3 j(P_k)=4 K_crit=3 ponte=OK
k=3 p_k=5 j(P_k)=6 K_crit=5 ponte=OK
k=4 p_k=7 j(P_k)=10 K_crit=9 ponte=OK
k=5 p_k=11 j(P_k)=14 K_crit=13 ponte=OK
k=6 p_k=13 j(P_k)=22 K_crit=21 ponte=OK
k=7 p_k=17 j(P_k)=26 K_crit=25 ponte=OK
k=8 p_k=19 j(P_k)=34 K_crit=33 ponte=OK
```

j(P_k) por varredura de dois períodos (maior corrida de não-coprimos + 1); K_crit pela busca
exaustiva de fases da definição do lab (o primeiro buraco tem de ser coberto por algum primo
restante, cuja fase fica então determinada). A ponte vale em k = 1..8, e j(P_6..8) = 22, 26, 34
batem com as linhas k = 6, 7, 8 de `tabelas/razao-k2.txt` (Tabela 1 de Ziller–Morack): isso fixa
também a **convenção** da tabela (tabula j, não j − 1).

```js
const primes=[2,3,5,7,11,13,17,19,23,29];
function jPrim(k){const ps=primes.slice(0,k);let P=ps.reduce((a,b)=>a*b,1);let best=0,run=0;
 for(let x=0;x<2*P;x++){let nc=ps.some(p=>x%p===0); if(nc){run++; if(run>best)best=run;} else run=0;} return best+1;}
function kcrit(k){const ps=primes.slice(0,k);
 function cobre(K){const cov=new Int8Array(K);
  function rec(i){let t=0; while(t<K&&cov[t])t++; if(t===K)return true; if(i===ps.length)return false;
   for(let j=i;j<ps.length;j++){ [ps[i],ps[j]]=[ps[j],ps[i]]; const p=ps[i]; const set=[];
     for(let u=t%p;u<K;u+=p) if(!cov[u]){cov[u]=1;set.push(u);}
     const ok=rec(i+1); for(const u of set)cov[u]=0; [ps[i],ps[j]]=[ps[j],ps[i]]; if(ok)return true;}
   return false;}
  return rec(0);}
 let K=1; while(cobre(K+1))K++; return K;}
for(let k=1;k<=8;k++){const j=jPrim(k),kc=kcrit(k);console.log(`k=${k} p_k=${primes[k-1]} j(P_k)=${j} K_crit=${kc} ponte=${kc===j-1?'OK':'FALHA'}`);}
```

**(2) A coluna lida é h(k)?** Sim. Cabeçalho da Tabela 2 (integral l.537): `k pk qk h(k) H(k) Ω(k)
ncov`; a linha 544 tem cinco campos, e as colunas Ω e ncov saem deslocadas pelo `pdftotext`
(integral l.563–585), não intercaladas. Três controles de alinhamento independentes: (a) a linha
k = 24 dá `234 236`, que é o `236 = H(24) > h(24) = 234` de Hajdu–Saradha (pré-print, integral
l.89), outra fonte; (b) Ziller–Morack, com outro layout (`n pn h(n) ω(n) nseq`), dá 258, e
2·128 + 2 = 258 pela identidade do artigo, conferida em 49 linhas por `razao-k2.js`; (c) a força
bruta acima fixa a convenção j nas linhas k = 6..8 da mesma família de tabelas.

**(3) A predição não cega compromete?** Não. O resultado é leitura de tabela, não inferência
testada por predição; a não-cegueira está declarada (§0), e o que protege é a conferência verbatim
(`verifica-trechos.js`: 30 trechos, 0 ausentes, controles negativos 0/4) mais os três controles de
alinhamento do item (2). Nenhum parâmetro foi escolhido depois de ver o dado.

**(4) §2.11 e vãos.** Cada afirmação externa carrega marcador de profundidade. As duas afirmações de
ausência (Hajdu–Saradha e Costello–Watts não imprimem k = 25) declaram texto de pré-print, motor
(`RegExp` do Node), denominador (775 e 724 linhas), controle positivo (`234`, `742`) e a ressalva de
que figuras não são extraídas — a pergunta 9 passa. Hagedorn 2009 e as versões Math. Comp. estão
registrados como vão (HTTP 403), não contornados. Pergunta 10: as exclusões de
`bundle/prova-contexto.md` (integrais por licença, publicados com 403, cópias PSQ, RC-T-225/OP-882,
T-227..T-231) não mediriam j(P_25) por outro caminho; a única que tocaria a conclusão é Hagedorn, e
ela mudaria **prioridade**, não o valor, porque dois trabalhos concordam.

**(5) Reprodução.** Rodados pelo revisor em 2026-10-10:
`node research/tarefas/T-226/outbox/codigo/razao-k2.js` e
`node research/tarefas/T-226/outbox/codigo/verifica-trechos.js`, saídas comparadas por `diff` com
`tabelas/razao-k2.txt` e `tabelas/verifica-trechos.txt`: **idênticas**, exit 0 nas duas. Limite: os
trechos são conferidos contra os **extratos** do executor, não contra o PDF; a fidelidade extrato →
PDF repousa no `sha256` do front matter de cada extrato e não foi reconferida (o revisor não baixou
os PDFs).

## Explicação rival

A mais barata: o 258 pertence a outra coluna (desalinhamento do `pdftotext`) ou a tabela tabula
j − 1, o que daria K_crit(97) = 258 ou 256. Excluída pelos três controles do item (2). Segunda
rival: a definição de K_crit do lab difere da de Jacobsthal (j\* vs j, primos excluídos, janela
aberta/fechada) — excluída pela leitura de §2 e pela força bruta da ponte em k ≤ 8.

## O que não caiu

- j(P_25) = h(25) = 258 lido em Ziller Tab. 2 e Ziller–Morack Tab. 1, com alinhamento conferido.
- Ponte K_crit(B) = j(P_π(B)) − 1 exata para a definição escrita de Bacias §2.
- Ramo do critério de morte, no juízo deste revisor: **j(P_25) − 1 = 257 → a hipótese aberta do lab
  perde precedência.** O ramo de falha não disparou.
- A razão (h(k) − 1)/k² varia de 0.5833 a 0.2939 em k = 6..54 (`tabelas/razao-k2.txt`); 0.43 como
  constante não descreve a faixa tabelada, e a entrega restringe a afirmação à faixa k ≤ 54.
- Tudo condicionado, como a entrega declara, à correção de tabelas computacionais publicadas, não
  certificadas.

## Oportunidades

Propostas do executor decididas por `propor.js confirmar` (critico-T226-s1, 2026-10-10):
1 → `OP-886` (passivo-científico, textos do lab); 2 → `OP-887` (vão de literatura Hagedorn / Math.
Comp.); 4 → `OP-888` (registro, célula 021 × O1-d de T-225). A proposta 3 foi encaminhada **sem OP
nova**: duplica `OP-877`, em execução em `T-227` por outro ator; `tabelas/razao-k2.txt` fica citável
como insumo daquela tarefa, que este parecer não julga.
