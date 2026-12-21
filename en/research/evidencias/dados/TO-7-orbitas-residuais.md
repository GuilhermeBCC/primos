---
id: research.evidencia.dados.to-7-orbitas-residuais.v1
tipo_documento: evidencia.dataset
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# T_O of the 7 residual orbits of T-074, over the 20 primes of the kill criterion

*(English translation of `research/evidencias/dados/TO-7-orbitas-residuais.md`. The Portuguese original is the record and the one the validator reads; front matter, ids, file names, commands and numbers are unchanged. The generator code block is reproduced verbatim, with its Portuguese comments and error messages, because it is code. Table headers are translated: `orbita` = orbit, `grau` = degree, `ajuste` = fit, `cego` = blind. Dots used as thousands separators in the original, as in 5.185.649, are kept.)*

## Why this document exists

`T-074` asks whether the 7 orbits `102, 103, 224, 479, 491, 517, 547` admit a closed form
in a basis that includes an ODD power of `u`. Its kill criterion requires a fit over **16
primes** and a blind prediction over **4**. `OP-372` measured that this was impossible to assemble: the only text artifact
that carried `T_O` per orbit
([[research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv]]) has **7 columns**
(`T_61..T_113`), and the remaining 13 only existed in the memory of `modelo_p_u_blind.js`, which
rebuilds them by Walsh-Hadamard over `hist_sinais_p<p>.csv` — **5.185.649 B**, 5.19x the
bundle ceiling of 1.000.000 B.

This document persists the **20 columns** in an artifact that the assembly can freeze. It is
the persistence variant that `OP-372` names; the alternative was to decompose `T-074`. Owner's
decision on 2026-08-25.

It does **not** fit a model, choose a basis nor conclude anything about the 7 orbits. It only carries
the input data. Whoever executes `T-074` does the fit.

## The table

7 orbits x 20 primes. Fit: `13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137,
149, 157`. Blind: `173, 181, 193, 197` — enumerated AFTER the hypothesis of `T-053` was
formed, and that is what makes the prediction blind in the strong sense.

| orbit | degree | \|O\| | T_13 | T_17 | T_29 | T_37 | T_41 | T_53 | T_61 | T_73 | T_89 | T_97 | T_101 | T_109 | T_113 | T_137 | T_149 | T_157 | T_173 | T_181 | T_193 | T_197 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 102 | 7 | 24 | -4992 | -15552 | -116352 | 121344 | 167616 | 274176 | -744576 | -257856 | -1447488 | 1046592 | -3617280 | 4967040 | 2431296 | -5163840 | -1057536 | -11476608 | 11378304 | 10196736 | -13021632 | -5022720 |
| 103 | 8 | 12 | -2496 | -7776 | -58176 | 60672 | 83808 | 137088 | -372288 | -128928 | -723744 | 523296 | -1808640 | 2483520 | 1215648 | -2581920 | -528768 | -5738304 | 5689152 | 5098368 | -6510816 | -2511360 |
| 224 | 7 | 24 | -4992 | -15552 | -116352 | 121344 | 167616 | 274176 | -744576 | -257856 | -1447488 | 1046592 | -3617280 | 4967040 | 2431296 | -5163840 | -1057536 | -11476608 | 11378304 | 10196736 | -13021632 | -5022720 |
| 479 | 8 | 6 | -1248 | -3888 | -29088 | 30336 | 41904 | 68544 | -186144 | -64464 | -361872 | 261648 | -904320 | 1241760 | 607824 | -1290960 | -264384 | -2869152 | 2844576 | 2549184 | -3255408 | -1255680 |
| 491 | 12 | 3 | -624 | -1944 | -14544 | 15168 | 20952 | 34272 | -93072 | -32232 | -180936 | 130824 | -452160 | 620880 | 303912 | -645480 | -132192 | -1434576 | 1422288 | 1274592 | -1627704 | -627840 |
| 517 | 8 | 24 | -4992 | -15552 | -116352 | 121344 | 167616 | 274176 | -744576 | -257856 | -1447488 | 1046592 | -3617280 | 4967040 | 2431296 | -5163840 | -1057536 | -11476608 | 11378304 | 10196736 | -13021632 | -5022720 |
| 547 | 11 | 12 | -2496 | -7776 | -58176 | 60672 | 83808 | 137088 | -372288 | -128928 | -723744 | 523296 | -1808640 | 2483520 | 1215648 | -2581920 | -528768 | -5738304 | 5689152 | 5098368 | -6510816 | -2511360 |

## How it was obtained

A method identical to that of `modelo_p_u_blind.js` (outbox of `T-053`), reimplemented here so as not to
depend on an outbox artifact of a task still under judgment:

1. the 14 factors (`A_i^s` for `i<4, s<2`; `E_ij` for `i<j<4`) under the action of `S4 x C2`,
   generating the 571 orbits of the 2^14 subsets;
2. `W_p` = Walsh-Hadamard transform of the sign histogram `hist_sinais_p<p>.csv`;
3. `T_O(p)` = sum of `W_p` over the members of orbit `O`.

Two arithmetic guards run on every cell and abort the generation if they fail: the sum of the
histogram has to match `(p-2)(p-3)(p-4)(p-5)`, and each `T_O` has to be an exact integer
within `Number.isSafeInteger`. Neither fired.

### Check against the frozen one

The **7 columns** that already existed in `gate_orbitas_s1_311.csv` (`T_61, T_73, T_89, T_97,
T_101, T_109, T_113`) were recomputed by this generator and compared cell by cell:
**49 comparisons, 49 equal**, plus the 7 orbit sizes. The 13 new columns come from the same
code that reproduces the 7 old ones exactly.

### Digests of the inputs

| file | role | sha256 (16 primeiros) |
|---|---|---|
| `hist_sinais_p13.csv` | fit | `d55c354c968f1f5c` |
| `hist_sinais_p17.csv` | fit | `65134b9c77b77dce` |
| `hist_sinais_p29.csv` | fit | `58ef32e77ddb0baa` |
| `hist_sinais_p37.csv` | fit | `f09feb27729005af` |
| `hist_sinais_p41.csv` | fit | `f1a4e423163ee677` |
| `hist_sinais_p53.csv` | fit | `48dfda6e458876ef` |
| `hist_sinais_p61.csv` | fit | `b6c33d3455c85447` |
| `hist_sinais_p73.csv` | fit | `cbbef514e9cd59d8` |
| `hist_sinais_p89.csv` | fit | `ae8fad2e9d05c9da` |
| `hist_sinais_p97.csv` | fit | `3be67065dd43ff10` |
| `hist_sinais_p101.csv` | fit | `f54ac0cd7c1e82c4` |
| `hist_sinais_p109.csv` | fit | `78ddc24c4c60773e` |
| `hist_sinais_p113.csv` | fit | `d823c46bc617757b` |
| `hist_sinais_p137.csv` | fit | `6b7c2d63479454a8` |
| `hist_sinais_p149.csv` | fit | `e88393aa5d425ca1` |
| `hist_sinais_p157.csv` | fit | `bd46df8e549dbeb2` |
| `hist_sinais_p173.csv` | blind | `4dc4f3ba3d93a5d5` |
| `hist_sinais_p181.csv` | blind | `b7b347413fd7ccb2` |
| `hist_sinais_p193.csv` | blind | `939874ba0225440f` |
| `hist_sinais_p197.csv` | blind | `d78b7d696f2ad82c` |

All in `research/tarefas/T-053/outbox/tabelas/`.

## The 7 orbits are one single column times 7 scalars

Measured in every cell of the table above, and it is the most consequential datum it carries:

    T_O(orbit, p) = |O| . f(p)     exactly, in the 7 orbits and in the 20 primes

with **the same** `f` for the 7. The sizes are `102: 24`, `103: 12`, `224: 24`, `479: 6`,
`491: 3`, `517: 24`, `547: 12`, and `f` is:

| prime | role | f(p) = T_O/\|O\| |
|---:|---|---:|
| 13 | fit | -208 |
| 17 | fit | -648 |
| 29 | fit | -4848 |
| 37 | fit | 5056 |
| 41 | fit | 6984 |
| 53 | fit | 11424 |
| 61 | fit | -31024 |
| 73 | fit | -10744 |
| 89 | fit | -60312 |
| 97 | fit | 43608 |
| 101 | fit | -150720 |
| 109 | fit | 206960 |
| 113 | fit | 101304 |
| 137 | fit | -215160 |
| 149 | fit | -44064 |
| 157 | fit | -478192 |
| 173 | **blind** | 474096 |
| 181 | **blind** | 424864 |
| 193 | **blind** | -542568 |
| 197 | **blind** | -209280 |

Exact divisibility checked cell by cell (`T_O % |O| == 0` in 140 of 140), and
`f(p)` identical across the 7 orbits at each of the 20 primes.

**This corrects the wording of `OP-372`.** It recorded `T_O/|O|` as *"constant and equal to
-31024 in all 7 available primes"*. The seven examples it lists are all at
`p = 61` (`-744576/24`, `-372288/12`, ...), and `f(61) = -31024`. The measured invariance
is **across orbits at a fixed prime**, not across primes: `f` takes **20 distinct values** at the 20
primes, from `f(13) = -208` to `f(157) = -478192`. The sentence of `OP-372` reads as if `T_O/|O|` did not
depend on `p`, and it does.

I do not interpret the fact — it belongs to the family that `OP-250` names (`T_O = |O| . W`), and whoever judges
merit is the `revisor-critico`. I record it because it is measured here and omitting it would be choosing what
is seen. The consequence for the design of `T-074` is in `OP-419`.

## Declared limitation

The table covers **only the 7 orbits of `T-074`**, not the 571. Whoever needs the others runs
the generator below with another list in `ALVO`. The inputs (`hist_sinais_p<p>.csv`) remain outside
any bundle: 5.19 ceilings.

## Generator, in full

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

Invocation: `node persiste_TO.js research/tarefas/T-053/outbox/tabelas`.
