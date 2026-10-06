---
id: RC-T-077
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-077
severidade: maior
estado: resolvida
ator: agente-3
origem: T-077 (revisao critica, agente-3)
criado_em: 2026-08-20
atualizado_em: 2026-09-07T12:30:28-03:00
---

# RC-T-077 — a anomalia A2 le como dois eixos independentes o que e um so: |Stab| = 48/|O| induz particao identica a de |O| nas 29, e a secao 4 afirma sobre os 118755 o que a propria saida mede sobre 2000 nulos e conta 46, nao 68

## Contrato e execução

Parecer de **mérito** por `agente-3`, papel `revisor-critico`. Não julgo conformidade e não
integro. Postura: refutar.

**Prometido** (`tarefa.md`): que a partição 24/5 das 29 órbitas sobreviventes de T-053 seja
determinada por algum rótulo por órbita disponível na enumeração, e não por tamanho nem por
grau. Critério de morte pré-registrado: falha se, esgotados os rótulos, nenhum particionar
exatamente `{28,221,226,550,563}` contra as outras 24.

**Medido pela entrega:** 104 rótulos varridos, `n_real = 33`, modelo nulo pré-registrado
(M=2000, semente 20260820) **mais** censo exato sobre os 118.755 subconjuntos de tamanho 5.
Veredito de execução declarado: `inconclusivo`, com recusa explícita de `passou` e de
`falhou`, sem promover claim.

**Reproduzi a entrega inteira, de duas formas.**

1. `node outbox/codigo/analise.js` na mesma máquina, `node v26.7.0`, exit 0: a saída é
   **byte a byte idêntica** à congelada em `outbox/tabelas/saida_analise.txt` (`diff` vazio),
   0 linhas `FALHA`. A entrega é reprodutível como afirma.
2. Script próprio, sem reusar `analise.js` (integral na última secção deste parecer): reconstruí as 572
   órbitas a partir de `FACTORS`/`transformFactor` do item (I), recomputei o estabilizador por
   força bruta sobre os 48 elementos de `G`, e escrevi meu próprio censo por união de fibras:

```
orbitas totais: 572   soma tamanhos: 16384
divergencias tamanho vs CSV: 0
|Stab| == 48/|O| em todas: true
E-tamanho:    separa alvo? false   censo= 9
E-stabOrdem:  separa alvo? false   censo= 9
E-ordensStab: separa alvo? true    censo= 13
E-rep:        separa alvo? true    censo= 118755
particao(|O|) === particao(|Stab|): true
fibras |O| tamanhos:          14,5,4,2,1,1,1,1
fibras ordensStab tamanhos:   14,5,4,1,1,1,1,1,1
ordens 28 : 1,2,2,2,2,2,2,2      ordens 566: 1,2,2,2,2,2,4,4
```

Todo número de cabeçalho da entrega bate com medição minha independente. **A lacuna não está
na medição.** Está em quatro frases que a entrega escreve ao lado dos números e que os números
não sustentam — e a mais séria é a leitura da anomalia A2.

## Achados

### 1 — `maior` — a anomalia A2 chama de "eixo independente" o mesmo eixo, reescrito

`outbox/resultado.md`, §6/A2, verbatim: *"A mesma órbita reaparece como obstrução única em um
eixo independente (simetria, não tamanho)."*

Não é eixo independente. Pelo teorema órbita-estabilizador, `|Stab| = |G|/|O| = 48/|O|` para
todo membro de toda órbita — e o próprio `analise.js` confere isso por força bruta na 566 e o
acha correto. `|Stab|` é função **bijetiva** de `|O|`, logo os dois rótulos induzem a **mesma
partição** das 29. Medido por mim, sem reusar o código da entrega:

```
|Stab| == 48/|O| em todas: true
particao(|O|) === particao(|Stab|): true
E-tamanho censo=9    E-stabOrdem censo=9
```

A própria entrega carrega a evidência disso e não a lê: em §5.3 `E-tamanho` e `E-stabOrdem`
estão na mesma linha, com taxa exata idêntica `7,579e-5`.

Consequência: a regra *"`|Stab| >= 6` acerta 28 das 29 e erra a 566"* é a mesma frase que
*"`|O| <= 8` acerta 28 das 29 e erra a 566"* — e esta última é literalmente a anomalia A2 de
T-075, a que originou esta tarefa. A2 não confirma nada por um segundo caminho: reescreve o
primeiro. A 566 é obstrução única em **um** eixo, não em dois.

Não derruba a conclusão `inconclusivo`, que não repousa em A2. Derruba a leitura de A2 — e
derrubava também a proposta 4 do executor, que pedia tarefa nova tendo essa coincidência de
dois eixos como motivo declarado.

**Menor conserto:** trocar "eixo independente (simetria, não tamanho)" por "o mesmo eixo,
reescrito — `|Stab| = 48/|O|` —, e a única novidade é a refinação por multiconjunto de ordens
de elemento"; ajustar §8 item 3 na mesma direção. Uma frase, sem remedir nada.

### 2 — `menor` — §4 afirma sobre o censo o que a saída mede sobre 2.000 nulos, e o número certo está impresso

`outbox/resultado.md`, §4, verbatim: *"**68 dos 104 não separam alvo nenhum** — nem o
verdadeiro, nem qualquer um dos 118.755."*

O 68 vem da linha 232 da saída, que diz outra coisa: *"rotulos que nao separam alvo nenhum
(nem o verdadeiro, nem qualquer nulo): 68"* — "nulo" ali são os **2.000 sorteados**. O número
do censo está impresso 78 linhas abaixo, na linha 310: *"rotulos que nao separam alvo nenhum
dos 118755: **46** de 104"*.

Dos 10 rótulos que §4 nomeia como exemplo dos "68 mudos", **8 separam pelo menos um alvo no
censo**: `E-tamanho` 9, `E-stabOrdem` 9, `E-edegSeq` 4, `E-nA` 3, `E-blocosVertice` 2,
`E-grau` 1, `E-nE` 1, `E-suporte` 1. Só `E-transitivo` e `E-completoNoSuporte` são mudos no
censo.

Não altera a conclusão, e o erro é de leitura da própria fonte, não de medição — mas infla a
seletividade aparente da varredura em 48 % (68 contra 46) num parágrafo que existe justamente
para dizer quão pouco os rótulos discriminam.

**Menor conserto:** trocar 68 por 46 e citar a linha 310; ou manter 68 e escrever "não separam
nenhum dos 2.000 nulos sorteados", citando a linha 232.

### 3 — `menor` — §5.3 atribui à regra pré-registrada uma estatística que ela não define

`outbox/resultado.md`, §5.3, verbatim: *"Pela regra pré-registrada nas `instrucoes.md`, passo
4, escrevo com a palavra que ela exige: o rótulo estrutural achado NÃO é estrutura."*

O passo 4 das `instrucoes.md` compara "a fração de alvos nulos com contagem `>= n_real`", com
`L` sendo o conjunto **fixado antes de olhar**. Sobre esse `L`, a própria entrega mede
`8,421e-6` (censo) e `0,0000` (amostra) — **pequeno**. Pela letra do que foi pré-registrado, a
condição 4 não dispara.

Os 3,87 % vêm de um `L` reduzido **depois** da medição (41 rótulos, os dois injetivos
removidos) com `n_real` recomputado para 1. A redução é metodologicamente melhor que a regra
original — é o conteúdo de `OP-259`, que registrei — e empurra na direção conservadora, o
oposto de conveniência. Mas é decisão do executor, pós-registro, e a entrega a apresenta como
exigência do texto pré-registrado.

Nada disso muda o veredito: o critério de sucesso do próprio executor (§1, três condições) já
barra `passou` de forma independente, pela terceira condição.

**Menor conserto:** uma frase declarando que a redução de `L` é do executor e pós-medição, e
que sobre o `L` literal do pré-registro a condição 4 não dispara — como `OP-259` registra.

### 4 — `menor` — "medição independente" descreve uma reconferência da mesma implementação

`outbox/resultado.md`, §8 item 1: *"`|O|` e grau não separam — confirmado por medição
independente da de T-075."*

O item (I) do bundle é `gate_orbitas_s1_311.js` **verbatim** — o mesmo código que produziu as
tabelas de T-053 e a medição de T-075. Reconstruir as órbitas com ele e concordar com a coluna
`tamanho_orbita` da tabela (A) é autoconsistência de uma implementação, não independência, e
não exclui artefato de implementação comum às duas (pergunta 2 do papel).

O fato afirmado **sobrevive**: reimplementei a enumeração e o estabilizador por conta própria e
obtive os mesmos números (`divergencias tamanho vs CSV: 0`). É a palavra que não cabe.

**Menor conserto:** trocar "medição independente" por "reconferência sobre a mesma
implementação congelada".

## Explicação rival

**Para o único positivo estrutural (`E-ordensStab`), a explicação rival mais barata é de
contagem pura, e a entrega a construiu, mediu e adotou** — por isso não é achado.

Das 29 órbitas, exatamente **6** têm multiconjunto de ordens de estabilizador que ocorre uma só
vez (fibras `14,5,4,1,1,1,1,1,1`: seis singletons). Cinco delas são a família B; a sexta é a
566. Qualquer rótulo fino o bastante para singularizar essas 6 e grosso o bastante para não
quebrar as outras 23 separa a família B, sem que nada aritmético participe. Conferi as fibras
por conta própria e batem. A entrega diz isto em A2 e quantifica em `13/118755`.

**A explicação rival que a entrega NÃO excluiu** é a do achado 1: que `E-ordensStab` seja
apenas `|O|` — o rótulo que T-075 já descartara — refinado um degrau. É exatamente o que é:
`|Stab| = 48/|O|`, e `E-ordensStab` refina `|Stab|` separando a 566 da 28. Lido assim, a
varredura não achou eixo novo; achou o eixo velho com uma casa decimal a mais. Não é
bloqueante porque a conclusão da entrega já é negativa e essa leitura só a torna mais negativa
— mas é a leitura correta, e é a que `T-078` tem de carregar.

Para o estrato 1 a explicação rival é a tautologia, e a entrega a declarou **antes** de medir
(§1.1) e a aplicou contra o próprio resultado (§7): a família B foi *definida* pela forma
fechada de `T_O`, logo `T_O`, `W(p)`, `base_usada` e os coeficientes a separarem é
consequência algébrica, não medição. O `1,095e-4` do estrato 1 não sustenta nada, e a entrega
diz isso com todas as letras.

## O que não caiu

Muita coisa, e vale dizer o que é.

- **Reprodutibilidade exata.** `node outbox/codigo/analise.js` devolve saída byte a byte
  idêntica à congelada, exit 0, 0 linhas `FALHA`. Sem rede, sem arquivo externo, dado de
  entrada embutido verbatim do bundle.
- **Ground truth.** As 8 conferências do bloco 0 (ordem de `G`, 14 fatores, as 7 classes de
  `classify_pair`, 572 órbitas, soma 16384, as 29 e as 36 contra as tabelas congeladas,
  `W(61)` com 2 valores) rodam **antes** de qualquer resultado e abortam com `exit(1)` se
  falharem. Refiz as principais por fora: nenhuma falha.
- **Constância na órbita.** Todo rótulo do estrato 2 é avaliado em todos os membros das 29 e
  tem de sair constante — 31 rótulos, zero variações. Sem esse controle a varredura inteira
  estaria envenenada, e ele foi feito.
- **A identidade do censo está certa.** "Um rótulo separa um alvo de tamanho 5 se e só se o
  alvo é união de fibras inteiras do rótulo" é verdadeiro sob o critério de separação usado.
  Reimplementei o censo com ela: 9, 13 e 118.755 batem.
- **A1 é achado do executor, e é correto.** `representante` é injetivo nas 29 e `E-rep` separa
  118.755 de 118.755, taxa `1,000`; o critério de morte da tarefa não podia disparar.
  Confirmei por medição própria. Registrado como `OP-258`.
- **A leitura de `R-13` (§7) é fiel à fonte.** Conferi `RETRACTIONS.md` linha 21 e
  `REGISTRY.md` linha 232, ambos congelados no bundle: erro semântico, identidade formal em
  `Z[p]`, 5 predições cegas com erro zero. A entrega usa isso **contra** o próprio estrato 1,
  que é o uso correto.
- **Gate de tautologia (§3 do papel): não se aplica e não foi burlado.** Nenhuma fórmula
  fechada nova sobe a R2+ aqui; o que havia de tautológico é o estrato 1, e a entrega o marcou
  como tautológico por conta própria.
- **A recusa de `passou` e de `falhou` é honesta.** Com `n_real = 33` e fração nula
  `8,421e-6` sobre o `L` pré-registrado havia um caminho de leitura que produzia "passou"; o
  executor não o tomou e argumentou contra si. É o oposto do defeito que o modelo nulo existe
  para pegar.
- **Nenhuma afirmação de ausência sobre fonte externa não lida (pergunta 9).** A entrega
  atribui o portão de precedência à montagem e escreve que ausência de precedente não é
  originalidade. As fontes que cita estão todas no bundle; conferi.
- **Nenhum claim promovido, nada escrito em `obsidian/` ou `legacy/`.** As únicas escritas são
  as quatro da `outbox/`, e as duas extras estavam autorizadas pelo `outbox_opcional` do
  manifesto.

## Menor conserto

Este parecer é `maior`, não `bloqueante`: a conclusão `inconclusivo` se sustenta e a medição
está certa. O que não cabe no rigor declarado são quatro frases, e as quatro se consertam sem
remedir nada:

1. §6/A2 e §8 item 3: "eixo independente (simetria, não tamanho)" → "o mesmo eixo, reescrito
   (`|Stab| = 48/|O|`); a novidade é só a refinação por ordens de elemento";
2. §4: "68 ... nem qualquer um dos 118.755" → "46 no censo (saída, linha 310)", ou manter 68 e
   dizer "dos 2.000 nulos sorteados (linha 232)";
3. §5.3: declarar que a redução de `L` é do executor e pós-medição, e que sobre o `L` literal
   do pré-registro a condição 4 não dispara;
4. §8 item 1: "medição independente" → "reconferência sobre a mesma implementação congelada".

Feitas as quatro, não me resta achado contra esta entrega.

## Oportunidades

Registradas nesta rodada, com corpo preenchido e histórico no mesmo ato. A fila de triagem
(`research/projecoes/fila-oportunidades.md`) foi regenerada com `oportunidades.js fila`, e as
cinco aparecem nela:

- `OP-258` — o critério de morte de T-077 é insatisfazível por construção (`representante` é
  injetivo; `E-rep` separa 118.755 de 118.755). Proposta 1 do executor, aceita.
  `papel_alvo: planejador`. Mesma classe de `OP-132`, `OP-254` e `OP-255`;
- `OP-259` — a condição 4 do modelo nulo agrega sobre `L` inteiro e um único rótulo injetivo
  crava a contagem de todo alvo. Proposta 2 do executor, aceita.
  `papel_alvo: montador-contexto`. É a base documental do achado 3;
- `OP-260` — 31 dos 104 rótulos são constantes nas 29: sete tabelas congeladas entregam quatro
  colunas informativas. Proposta 5 do executor, aceita. `papel_alvo: montador-contexto`;
- `OP-261` — `propor.js confirmar` resolve o root das tarefas contra o `cwd` e não contra o
  `--task-dir` recebido: rodado de dentro de `T-077/`, criou a tarefa em
  `T-077/research/tarefas/T-001/` com o contador de ID recomeçando em `T-001`, ID que já
  pertence a uma tarefa de 2026-08-11. Medido por mim nesta rodada; a árvore intrusa foi
  removida, a decisão refeita da raiz com `--root research/tarefas` (que produziu `T-078`) e a
  nota ficou em `T-077/outbox/propostas.md`. `papel_alvo: revisor-critico`.

- `OP-262` — `projetar.js` lê `obsidian/brain/REGISTRY.md` e o diretório `obsidian/` não existe
  mais (o legado está em `legacy/brain/`): a regeneração aborta com `ENOENT` antes de escrever,
  e `graph.json`, `index.md` e `index.html` estão congelados em 2026-08-15, `fronteiras.md` e
  `objetivos.md` em 2026-08-12. `preflight` passa, porque valida documentos e não a atualidade
  das projeções. Achado meu, fora do alvo desta tarefa, medido ao tentar levar as quatro
  oportunidades acima à fila de triagem. `papel_alvo: diretor`. Não é `OP-134`: ali falta um
  passo, aqui a regeneração é impossível.

Reencontrados, sem registrar duplicata:

- `OP-150` (aberta) — `propor.js confirmar` grava "recusada" para proposta do tipo
  `oportunidade` **mesmo quando aceita** pelo revisor. Aconteceu de novo: aceitei 1, 2 e 5 e o
  registro permanente diz "recusada" nas três, com o encaminhamento ao lado. As três estão
  criadas;
- `OP-108` / `OP-139` (abertas) — `revisao-critica.js criar` ignorou o `--ator agente-3` que
  passei e gravou `origem: revisao critica avulsa` sem campo `ator`. Corrigi o front matter à
  mão para `ator: agente-3` e `origem: T-077 (revisao critica, agente-3)`, como o precedente
  `RC-T-076`. Medição nova para as duas, não oportunidade nova;
- `OP-248` (aberta) — o papel manda escrever o parecer na `outbox/` da tarefa,
  `revisao-critica.js` grava em `research/revisoes/` e a allowlist da outbox recusa o arquivo.
  Segui a ferramenta, como toda a série `RC-*` anterior.

**Decisão sobre as propostas do executor** (§12 do papel): aceitas 1, 2, 3 e 5; recusada a 4.
A 3 virou `T-078`. A 4 — *"a órbita 566 é a única obstrução a `|Stab|` separar as famílias"* —
foi recusada por duas razões: (a) o motivo declarado é a coincidência "em dois eixos
independentes, tamanho e simetria", que o achado 1 mede como um eixo só; (b) o objeto já cabe
dentro do critério de morte da proposta 3, aceita — qualquer rótulo que separe dá veredito
sobre a 566 como subproduto, e se nenhum separar, a proposta 4 morre junto. Duas negativas.

## Anexo — o script de verificação do revisor, integral

Embutido aqui porque a `outbox/` de T-077 não me aceita arquivo (`OP-248`/`OP-249`, abertas) e
número sem fonte vira suspeito. Roda sozinho, sem argumento, sem rede e sem ler arquivo: as
definições vêm do item (I) do bundle e as duas colunas de referência da tabela (A) estão
embutidas.

```js
// verificacao independente do critico (agente-3) — nao reusa analise.js
const N=14, NMASK=1<<N;
const FACTORS=[];
for(let i=0;i<4;i++){FACTORS.push(["A",i,0]);FACTORS.push(["A",i,1]);}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)FACTORS.push(["E",i,j]);
const KEY=f=>f.join("|"); const INDEX=new Map(FACTORS.map((f,i)=>[KEY(f),i]));
function tf(f,perm,swap){const[k,a,b]=f;if(k==="A"){let s=b;if(swap)s=1-s;return["A",perm[a],s];}
 const i=perm[a],j=perm[b];return["E",Math.min(i,j),Math.max(i,j)];}
function perms(a){if(a.length<=1)return[a];const r=[];for(let i=0;i<a.length;i++){const rest=[...a.slice(0,i),...a.slice(i+1)];for(const q of perms(rest))r.push([a[i],...q]);}return r;}
const G=[];
for(const p of perms([0,1,2,3]))for(const sw of [false,true])G.push(FACTORS.map(f=>INDEX.get(KEY(tf(f,p,sw)))));
if(G.length!==48) throw new Error("G nao tem 48");
const permMask=(g,m)=>{let r=0;for(let i=0;i<N;i++)if(m&(1<<i))r|=(1<<g[i]);return r;};
const pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
// orbitas
const orbId=new Int32Array(NMASK).fill(-1); const orbs=[];
for(let m=0;m<NMASK;m++){if(orbId[m]!==-1)continue;const id=orbs.length;const mem=new Set();
 for(const g of G)mem.add(permMask(g,m));for(const s of mem)orbId[s]=id;
 orbs.push({id,rep:m,grau:pc(m),membros:[...mem].sort((a,b)=>a-b)});}
console.log("orbitas totais:",orbs.length,"soma tamanhos:",orbs.reduce((s,o)=>s+o.membros.length,0));
// ordem de um elemento de G (permutacao de 14 indices)
function ordem(g){let cur=g.map((_,i)=>i);let k=0;
 while(true){cur=cur.map((_,i)=>g[cur[i]]);k++;if(cur.every((v,i)=>v===i))return k;}}
const ORD=G.map(ordem);
const CINCO=[28,221,226,550,563];
const AS29=[28,37,38,41,45,88,98,100,217,220,221,222,223,225,226,231,253,306,346,380,411,431,499,503,512,550,553,563,566];
// tabela A: orbita->representante
const REP={28:271,37:283,38:287,41:307,45:319,88:781,98:797,100:799,217:2821,220:2831,221:2837,222:2838,223:2839,225:2847,226:2879,231:2885,253:3023,306:3349,346:3439,380:3860,411:3925,431:3965,499:7952,503:7957,512:7989,550:16128,553:16133,563:16213,566:16218};
const TAM={28:6,37:48,38:24,41:24,45:12,88:48,98:48,100:48,217:24,220:12,221:8,222:24,223:24,225:24,226:4,231:24,253:12,306:48,346:24,380:24,411:24,431:24,499:24,503:24,512:24,550:1,553:12,563:2,566:6};
const rows=AS29.map(id=>{
  const o=orbs[orbId[REP[id]]];
  const stab=[]; for(let gi=0;gi<48;gi++) if(permMask(G[gi],o.rep)===o.rep) stab.push(gi);
  const ordens=stab.map(gi=>ORD[gi]).sort((a,b)=>a-b).join(",");
  return {id, tam:o.membros.length, tamCSV:TAM[id], stab:stab.length, ordens};
});
let bad=rows.filter(r=>r.tam!==r.tamCSV);
console.log("divergencias tamanho vs CSV:",bad.length);
console.log("|Stab| == 48/|O| em todas:",rows.every(r=>r.stab===48/r.tam));
// funcao separa
const idx=new Map(AS29.map((v,i)=>[v,i]));
function fibras(vals){const m=new Map();vals.forEach((v,i)=>{if(!m.has(v))m.set(v,[]);m.get(v).push(i)});return [...m.values()];}
function separa(vals,alvoIdx){const S=new Set(alvoIdx);const va=new Set(),vb=new Set();
 vals.forEach((v,i)=>{(S.has(i)?va:vb).add(v)});for(const v of va)if(vb.has(v))return false;return true;}
// censo exato: quantos dos C(29,5) o rotulo separa = subconjuntos de fibras com soma 5
function censo(vals){const f=fibras(vals).map(a=>a.length);
 let cnt=0; const n=f.length;
 (function rec(i,s){if(s===5){cnt++;return}if(i>=n||s>5)return;rec(i+1,s+f[i]);rec(i+1,s);})(0,0);
 return cnt;}
const alvo=CINCO.map(v=>idx.get(v));
const vTam=rows.map(r=>r.tam), vStab=rows.map(r=>r.stab), vOrd=rows.map(r=>r.ordens), vRep=AS29.map(v=>REP[v]);
console.log("E-tamanho: separa alvo?",separa(vTam,alvo),"censo=",censo(vTam));
console.log("E-stabOrdem: separa alvo?",separa(vStab,alvo),"censo=",censo(vStab));
console.log("E-ordensStab: separa alvo?",separa(vOrd,alvo),"censo=",censo(vOrd));
console.log("E-rep: separa alvo?",separa(vRep,alvo),"censo=",censo(vRep));
// as duas particoes |O| e |Stab| sao a mesma?
const pTam=JSON.stringify(fibras(vTam).map(a=>a.join(",")).sort());
const pStab=JSON.stringify(fibras(vStab).map(a=>a.join(",")).sort());
console.log("particao(|O|) === particao(|Stab|):",pTam===pStab);
console.log("fibras |O| tamanhos:",fibras(vTam).map(a=>a.length).sort((a,b)=>b-a).join(","));
console.log("fibras ordensStab tamanhos:",fibras(vOrd).map(a=>a.length).sort((a,b)=>b-a).join(","));
console.log("ordens 28 :",rows.find(r=>r.id===28).ordens);
console.log("ordens 566:",rows.find(r=>r.id===566).ordens);
console.log("|Stab| das 5:",CINCO.map(v=>rows.find(r=>r.id===v).stab).join(","));
console.log("|Stab| das 24:",AS29.filter(v=>!CINCO.includes(v)).map(v=>rows.find(r=>r.id===v).stab).join(","));
```
