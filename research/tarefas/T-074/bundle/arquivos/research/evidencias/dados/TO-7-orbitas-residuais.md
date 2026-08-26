---
id: research.evidencia.dados.to-7-orbitas-residuais.v1
tipo_documento: evidencia.dataset
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# T_O das 7 orbitas residuais de T-074, nos 20 primos do criterio de morte

## Por que este documento existe

`T-074` pergunta se as 7 orbitas `102, 103, 224, 479, 491, 517, 547` admitem forma fechada
numa base que inclua potencia IMPAR de `u`. O criterio de morte dela exige ajuste em **16
primos** e predicao cega em **4**. `OP-372` mediu que isso era immontavel: o unico artefato de
texto que carregava `T_O` por orbita
([[research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv]]) tem **7 colunas**
(`T_61..T_113`), e as 13 restantes so existiam em memoria de `modelo_p_u_blind.js`, que as
reconstroi por Walsh-Hadamard sobre `hist_sinais_p<p>.csv` — **5.185.649 B**, 5,19x o teto de
bundle de 1.000.000 B.

Este documento persiste as **20 colunas** num artefato que a montagem consegue congelar. E a
variante de persistencia que `OP-372` nomeia; a alternativa era decompor `T-074`. Decisao do
dono em 2026-08-25.

Ele **nao** ajusta modelo, nao escolhe base e nao conclui nada sobre as 7 orbitas. So carrega
o dado de entrada. Quem executa `T-074` faz o ajuste.

## A tabela

7 orbitas x 20 primos. Ajuste: `13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137,
149, 157`. Cegos: `173, 181, 193, 197` — enumerados DEPOIS de a hipotese de `T-053` ser
formada, e e isso que torna a predicao cega no sentido forte.

| orbita | grau | \|O\| | T_13 | T_17 | T_29 | T_37 | T_41 | T_53 | T_61 | T_73 | T_89 | T_97 | T_101 | T_109 | T_113 | T_137 | T_149 | T_157 | T_173 | T_181 | T_193 | T_197 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 102 | 7 | 24 | -4992 | -15552 | -116352 | 121344 | 167616 | 274176 | -744576 | -257856 | -1447488 | 1046592 | -3617280 | 4967040 | 2431296 | -5163840 | -1057536 | -11476608 | 11378304 | 10196736 | -13021632 | -5022720 |
| 103 | 8 | 12 | -2496 | -7776 | -58176 | 60672 | 83808 | 137088 | -372288 | -128928 | -723744 | 523296 | -1808640 | 2483520 | 1215648 | -2581920 | -528768 | -5738304 | 5689152 | 5098368 | -6510816 | -2511360 |
| 224 | 7 | 24 | -4992 | -15552 | -116352 | 121344 | 167616 | 274176 | -744576 | -257856 | -1447488 | 1046592 | -3617280 | 4967040 | 2431296 | -5163840 | -1057536 | -11476608 | 11378304 | 10196736 | -13021632 | -5022720 |
| 479 | 8 | 6 | -1248 | -3888 | -29088 | 30336 | 41904 | 68544 | -186144 | -64464 | -361872 | 261648 | -904320 | 1241760 | 607824 | -1290960 | -264384 | -2869152 | 2844576 | 2549184 | -3255408 | -1255680 |
| 491 | 12 | 3 | -624 | -1944 | -14544 | 15168 | 20952 | 34272 | -93072 | -32232 | -180936 | 130824 | -452160 | 620880 | 303912 | -645480 | -132192 | -1434576 | 1422288 | 1274592 | -1627704 | -627840 |
| 517 | 8 | 24 | -4992 | -15552 | -116352 | 121344 | 167616 | 274176 | -744576 | -257856 | -1447488 | 1046592 | -3617280 | 4967040 | 2431296 | -5163840 | -1057536 | -11476608 | 11378304 | 10196736 | -13021632 | -5022720 |
| 547 | 11 | 12 | -2496 | -7776 | -58176 | 60672 | 83808 | 137088 | -372288 | -128928 | -723744 | 523296 | -1808640 | 2483520 | 1215648 | -2581920 | -528768 | -5738304 | 5689152 | 5098368 | -6510816 | -2511360 |

## Como foi obtido

Metodo identico ao de `modelo_p_u_blind.js` (outbox de `T-053`), reimplementado aqui para nao
depender de artefato de outbox de tarefa ainda em julgamento:

1. os 14 fatores (`A_i^s` para `i<4, s<2`; `E_ij` para `i<j<4`) sob a acao de `S4 x C2`,
   gerando as 571 orbitas dos 2^14 subconjuntos;
2. `W_p` = transformada de Walsh-Hadamard do histograma de sinais `hist_sinais_p<p>.csv`;
3. `T_O(p)` = soma de `W_p` sobre os membros da orbita `O`.

Duas guardas de aritmetica rodam em toda celula e abortam a geracao se falharem: a soma do
histograma tem de bater com `(p-2)(p-3)(p-4)(p-5)`, e cada `T_O` tem de ser inteiro exato
dentro de `Number.isSafeInteger`. Nenhuma disparou.

### Conferencia contra o congelado

As **7 colunas** que ja existiam em `gate_orbitas_s1_311.csv` (`T_61, T_73, T_89, T_97,
T_101, T_109, T_113`) foram recomputadas por este gerador e comparadas celula a celula:
**49 comparacoes, 49 iguais**, mais os 7 tamanhos de orbita. As 13 colunas novas saem do mesmo
codigo que reproduz as 7 antigas exatamente.

### Digests das entradas

| arquivo | papel | sha256 (16 primeiros) |
|---|---|---|
| `hist_sinais_p13.csv` | ajuste | `d55c354c968f1f5c` |
| `hist_sinais_p17.csv` | ajuste | `65134b9c77b77dce` |
| `hist_sinais_p29.csv` | ajuste | `58ef32e77ddb0baa` |
| `hist_sinais_p37.csv` | ajuste | `f09feb27729005af` |
| `hist_sinais_p41.csv` | ajuste | `f1a4e423163ee677` |
| `hist_sinais_p53.csv` | ajuste | `48dfda6e458876ef` |
| `hist_sinais_p61.csv` | ajuste | `b6c33d3455c85447` |
| `hist_sinais_p73.csv` | ajuste | `cbbef514e9cd59d8` |
| `hist_sinais_p89.csv` | ajuste | `ae8fad2e9d05c9da` |
| `hist_sinais_p97.csv` | ajuste | `3be67065dd43ff10` |
| `hist_sinais_p101.csv` | ajuste | `f54ac0cd7c1e82c4` |
| `hist_sinais_p109.csv` | ajuste | `78ddc24c4c60773e` |
| `hist_sinais_p113.csv` | ajuste | `d823c46bc617757b` |
| `hist_sinais_p137.csv` | ajuste | `6b7c2d63479454a8` |
| `hist_sinais_p149.csv` | ajuste | `e88393aa5d425ca1` |
| `hist_sinais_p157.csv` | ajuste | `bd46df8e549dbeb2` |
| `hist_sinais_p173.csv` | cego | `4dc4f3ba3d93a5d5` |
| `hist_sinais_p181.csv` | cego | `b7b347413fd7ccb2` |
| `hist_sinais_p193.csv` | cego | `939874ba0225440f` |
| `hist_sinais_p197.csv` | cego | `d78b7d696f2ad82c` |

Todos em `research/tarefas/T-053/outbox/tabelas/`.

## As 7 orbitas sao uma so coluna vezes 7 escalares

Medido em toda celula da tabela acima, e o dado mais consequente que ela carrega:

    T_O(orbita, p) = |O| . f(p)     exatamente, nas 7 orbitas e nos 20 primos

com **a mesma** `f` para as 7. Os tamanhos sao `102: 24`, `103: 12`, `224: 24`, `479: 6`,
`491: 3`, `517: 24`, `547: 12`, e `f` e:

| primo | papel | f(p) = T_O/\|O\| |
|---:|---|---:|
| 13 | ajuste | -208 |
| 17 | ajuste | -648 |
| 29 | ajuste | -4848 |
| 37 | ajuste | 5056 |
| 41 | ajuste | 6984 |
| 53 | ajuste | 11424 |
| 61 | ajuste | -31024 |
| 73 | ajuste | -10744 |
| 89 | ajuste | -60312 |
| 97 | ajuste | 43608 |
| 101 | ajuste | -150720 |
| 109 | ajuste | 206960 |
| 113 | ajuste | 101304 |
| 137 | ajuste | -215160 |
| 149 | ajuste | -44064 |
| 157 | ajuste | -478192 |
| 173 | **cego** | 474096 |
| 181 | **cego** | 424864 |
| 193 | **cego** | -542568 |
| 197 | **cego** | -209280 |

Divisibilidade exata conferida celula a celula (`T_O % |O| == 0` em 140 de 140), e
`f(p)` identica entre as 7 orbitas em cada um dos 20 primos.

**Isto corrige a redacao de `OP-372`.** Ela registrou `T_O/|O|` como *"constante e igual a
-31024 em todos os 7 primos disponiveis"*. Os sete exemplos que ela lista sao todos em
`p = 61` (`-744576/24`, `-372288/12`, ...), e `f(61) = -31024`. A invariancia medida e
**entre orbitas a primo fixo**, nao entre primos: `f` assume **20 valores distintos** nos 20
primos, de `f(13) = -208` a `f(157) = -478192`. A frase de `OP-372` le como se `T_O/|O|` nao
dependesse de `p`, e depende.

Nao interpreto o fato — e da familia que `OP-250` nomeia (`T_O = |O| . W`), e quem julga
merito e o `revisor-critico`. Registro porque esta medido aqui e omitir seria escolher o que
se ve. A consequencia para o desenho de `T-074` esta em `OP-419`.

## Limitacao declarada

A tabela cobre **so as 7 orbitas de `T-074`**, nao as 571. Quem precisar das outras roda o
gerador abaixo com outra lista em `ALVO`. As entradas (`hist_sinais_p<p>.csv`) continuam fora
de qualquer bundle: 5,19 tetos.

## Gerador, integral

```js
// Persiste T_O das 7 orbitas residuais de T-074 nos 20 primos (16 de ajuste + 4 cegos).
// Metodo identico ao de modelo_p_u_blind.js: orbitas sob S4 x C2 nos 14 fatores,
// W = Walsh-Hadamard do histograma de sinais, T_O = soma de W sobre os membros da orbita.
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const TAB = process.argv[2];
const N = 14, NMASK = 1 << N;
const AJUSTE = [13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157];
const CEGOS = [173,181,193,197];
const TODOS = [...AJUSTE, ...CEGOS];
const ALVO = [102,103,224,479,491,517,547];

const FACTORS = [];
for (let i=0;i<4;i++){FACTORS.push(["A",i,0]);FACTORS.push(["A",i,1]);}
for (let i=0;i<4;i++) for (let j=i+1;j<4;j++) FACTORS.push(["E",i,j]);
const KEY=(f)=>f.join("|"); const INDEX=new Map(FACTORS.map((f,i)=>[KEY(f),i]));
function tf(f,perm,swap){const [k,a,b]=f;
  if(k==="A"){let s=b; if(swap)s=1-s; return ["A",perm[a],s];}
  const i=perm[a],j=perm[b]; return ["E",Math.min(i,j),Math.max(i,j)];}
function perms(arr){if(arr.length<=1)return [arr];const r=[];
  for(let i=0;i<arr.length;i++){const rest=[...arr.slice(0,i),...arr.slice(i+1)];
    for(const q of perms(rest))r.push([arr[i],...q]);}return r;}
const G=[]; for(const p of perms([0,1,2,3])) for(const s of [false,true]) G.push(FACTORS.map((f)=>INDEX.get(KEY(tf(f,p,s)))));
function popcount(x){let c=0;while(x){x&=x-1;c++;}return c;}
const orbId=new Int32Array(NMASK).fill(-1), orbs=[];
{const pm=(g,m)=>{let r=0;for(let i=0;i<N;i++)if(m&(1<<i))r|=(1<<g[i]);return r;};
 for(let m=0;m<NMASK;m++){if(orbId[m]!==-1)continue;const id=orbs.length,mem=new Set();
  for(const g of G)mem.add(pm(g,m)); for(const s of mem)orbId[s]=id;
  orbs.push({id,rep:m,grau:popcount(m),membros:[...mem]});}}
function wht(h){const w=Float64Array.from(h);
  for(let len=1;len<NMASK;len<<=1)for(let i=0;i<NMASK;i+=len<<1)
    for(let j=i;j<i+len;j++){const a=w[j],b=w[j+len];w[j]=a+b;w[j+len]=a-b;}return w;}

const digests={};
const W={};
for(const p of TODOS){
  const fp=path.join(TAB,`hist_sinais_p${p}.csv`);
  const raw=fs.readFileSync(fp);
  digests[p]=crypto.createHash("sha256").update(raw).digest("hex");
  const h=new Float64Array(NMASK); let soma=0;
  for(const l of raw.toString("utf8").trim().split(/\r?\n/).slice(1)){
    const c=l.split(","); h[+c[1]]=+c[3]; soma+=+c[3];}
  const esp=(p-2)*(p-3)*(p-4)*(p-5);
  if(soma!==esp) throw new Error(`histograma p=${p}: ${soma} != ${esp}`);
  W[p]=wht(h);
}
const TO=(o,p)=>{let s=0;const w=W[p];for(const m of o.membros)s+=w[m];return s;};

const linhas=[];
for(const id of ALVO){
  const o=orbs[id];
  const row={orbita:id, grau:o.grau, tamanho:o.membros.length, rep:o.rep, T:{}};
  for(const p of TODOS){
    const v=TO(o,p);
    if(!Number.isInteger(v)) throw new Error(`T_O nao inteiro: orbita ${id}, p=${p}, v=${v}`);
    if(!Number.isSafeInteger(v)) throw new Error(`T_O fora do inteiro seguro: orbita ${id}, p=${p}`);
    row.T[p]=v;
  }
  linhas.push(row);
}
console.log(JSON.stringify({primos:TODOS,ajuste:AJUSTE,cegos:CEGOS,digests,linhas},null,1));
```

Invocacao: `node persiste_TO.js research/tarefas/T-053/outbox/tabelas`.
