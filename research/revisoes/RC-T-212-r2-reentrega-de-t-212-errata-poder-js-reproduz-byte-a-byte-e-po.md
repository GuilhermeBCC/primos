---
id: RC-T-212-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-212
ator: agente-3
severidade: menor
estado: aberta
origem: T-212
criado_em: 2026-10-04T18:16:36-03:00
atualizado_em: 2026-10-04T18:16:36-03:00
---

# RC-T-212-r2 — reentrega de T-212: errata_poder.js reproduz byte a byte e por implementacao independente; as erratas fazem a conclusao caber no poder medido; resta a reescala da secao 10 afirmada sem a incerteza de sigma

## Contrato e execução

**Exposicao previa, declarada.** `agente-3` executou `T-082` (insumo de `T-212`) e escreveu
`RC-T-212` (`maior`) contra a entrega anterior. Nao executei `T-212`, nao montei o bundle e nao
consertei a reentrega. Este parecer julga a **reentrega** (evento `000013`, `agente-4`), que so
acrescenta erratas datadas as secoes 6, 9 e 10 de `outbox/resultado.md` e um script novo,
`outbox/codigo/errata_poder.js`.

**O que a reentrega promete:** consertar o achado 1 (`maior`) de `RC-T-212` — a linguagem das
secoes 6 e 9 excedia o poder do criterio — e o achado 2 (`menor`) — o sentido do vies de `V` em
`n` grande —, sem tocar grade, criterio, contagem nem secoes 0–2, com todo numero novo por comando.

**O que conferi, e com que comando:**

- **escopo do diff.** `git diff f35a15de 3a14280a --stat -- research/tarefas/T-212/outbox`:
  so `resultado.md` (+48 −2), `propostas.md` (+9, a minha propria decisao gravada por
  `propor.js confirmar` na rodada anterior), `codigo/errata_poder.js` (novo) e
  `tabelas/errata_poder_saida.txt` (novo). `f35a15de` e o commit cujo `resultado.md` tem
  `sha256 = cc3df379...`, o mesmo do evento `000010` (`git show f35a15de:<arquivo> | sha256sum`).
  O diff de `resultado.md` tem tres hunks, todos a partir da linha 271 (secao 6, secao 9,
  secao 10); **nenhum toca as secoes 0–2**, e nenhuma linha original foi apagada — as duas
  linhas removidas reaparecem iguais, precedidas ou seguidas da nota *"preservado"*.
- **codigo e dados pinados.** `sha256sum` na copia isolada: `contagem.js = 5c2f1d28...`,
  `grade.js = 0f047e3b...`, `modelo.js = 6f609cb8...` (iguais aos do evento `000010`),
  `grade_pre_registrada.json = e02b9708...c6ef2f` (igual ao digest pre-registrado);
  `contagem_saida.txt` nao aparece no `--stat` acima, logo inalterado desde `f35a15de`.
- **reexecucao isolada.** Copiei `outbox/` para `<scratchpad>/agente-3-T-212/r2/` e rodei
  `node codigo/errata_poder.js tabelas/contagem_saida.txt`: saida **identica** a
  `tabelas/errata_poder_saida.txt` (`diff`, com CR removido).
- **conferencia independente** (`confere_errata.js`, apendice abaixo, `sha256 = 69bd0625...`),
  com implementacoes diferentes das da entrega:
  - (1) inclinacao por regressao completa com tres interceptos e eliminacao gaussiana (a
    entrega usa a forma fechada centrada): `b = -0.0482`, `ep = 0.2582`, IC95
    `[-0.554, 0.458]` — igual;
  - (2) poder por xorshift128+ e metodo polar (a entrega usa mulberry32 e Box-Muller), 20000
    realizacoes: morte `0.9922 / 0.9798 / 0.9346 / 0.6911 / 0.3622` em
    `delta = 0 / 0.25 / 0.5 / 1 / 1.5`, ep de Monte Carlo `0.0006` a `0.0034`; a entrega da
    `0.9913 / 0.9806 / 0.9321 / 0.6929 / 0.3671`. Todas as diferencas cabem em ~1,5 ep
    [juizo: maior diferenca `0.0049` em `delta = 1.5`, contra ep `0.0034`];
  - (3) cauda normal por Simpson (a entrega usa Abramowitz-Stegun 7.1.26):
    `P(|z| >= 2.102) = 0.03555`, `P(max de 10 >= 2.102) = 0.3037` — igual;
  - (4) `z` recomputado de `(obs - E)/sqrt(V)` difere do publicado em no maximo `4.25e-4`
    (arredondamento das colunas); reescalados: `2.405, 0.080, 1.243` e `-2.583, -0.031, -0.370`
    — iguais.
- **numero sem comando.** Li as tres erratas linha a linha: cada numero novo carrega
  `[comando: node codigo/errata_poder.js ...]` com o bloco, ou `[relato: RC-T-212]` (o `2.102` e
  as tres probabilidades do parecer anterior), ou o rotulo `[juizo: ...]` (o "~0,5" como
  arredondamento declarado dos extremos do IC95). O `995/1000` citado na errata da secao 6 ja
  estava na secao 5 da entrega original (linha 222). Nao achei numero novo sem fonte.

**A lacuna que restava (achado 1 de `RC-T-212`) fechou.** A secao 6 agora diz que o criterio
disparou, que *"o ponto de T-082 era flutuacao"* e o **rotulo** pre-registrado do desfecho e
nao conclusao, que o disparo e esperado sob o nulo e sob deriva de ate ~1 sigma por passo, e
que a selecao e rival nao separada. A secao 9 troca a ausencia por *"nenhuma deriva da media de
`z` acima de ~0,5 sigma por passo de `n`, nesta grade, e sem poder para deriva menor"*, e
rebaixa *"compativel com flutuacao"* a compatibilidade, nao explicacao escolhida. Isso e o que
a evidencia medida sustenta. O desfecho `falhou` por criterio de morte continua correto: o
criterio foi aplicado como escrito, e a errata nao o reinterpretou.

## Achados

1. **[menor] A reescala da errata da secao 10 e afirmada como ponto, sem a incerteza de
   `sigma(z)` — e o defeito nasceu no meu proprio parecer anterior.** A errata diz que padronizar
   por `V` **encolhe** `abs(z)` em `n = 200, 1000` e que, reescalado, *"o ramo A auxiliar
   deixaria de disparar"*. Os dois `sigma(z)` (`0.777`, `0.772`) vem de 30 `k` cada (bloco
   `DIAG (i-b)`); o IC95 de qui-quadrado com 29 gl e `[0.619, 1.045]` em `n = 200` e
   `[0.615, 1.038]` em `n = 1000` (`confere_errata.js`, bloco (4b), Wilson-Hilferty) — **ambos
   contem 1**. No extremo superior, `max abs(z)/sigma` vale `1.789` e `1.921`, abaixo de 2, e o
   ramo A auxiliar voltaria a disparar. Alem disso, a varredura cobre `k` em `[3*10^5, 3*10^6]`
   e a grade usa tambem `k = 10^5` e `10^7`, fora dela. A frase *"o vies esconde, nao fabrica"*
   e a direcao sugerida pela estimativa pontual, nao fato medido. A mesma afirmacao, com a mesma
   falta, esta no achado 2 de `RC-T-212`, de onde a errata a tirou: o erro de origem e meu.
   **Nao muda o veredito** — o ramo B e `0 de 3` sob qualquer reescala positiva por `n`
   [juizo: leitura das tres sequencias reescaladas, nenhuma monotona, nem em `z` nem em
   `abs(z)`], e a variancia ja e objeto de `T-215`. **Menor conserto:** na proxima vez que a
   secao 10 for tocada, trocar "encolhe" e "deixaria de disparar" por "na estimativa pontual de
   `sigma(z)`, cujo IC95 com 30 `k` contem 1"; nao justifica nova devolucao.

Pergunta 9 (ausencia/ineditismo): a unica ausencia afirmada e estatistica e agora vem com o
poder declarado; nada de ineditismo. Pergunta 10: a reentrega nao mexeu no bundle
(`git diff f35a15de 3a14280a --stat -- research/tarefas/T-212/bundle` vazio); as nove exclusoes
ja lidas em `RC-T-212` continuam as mesmas. Gate de tautologia: nao se aplica.

## Explicação rival

Para "a errata consertou o defeito", a rival mais barata seria a errata ter deslocado a
conclusao forte para outro lugar do texto. Procurei por
`grep -n -i "flutuac\|ausencia\|contraria\|refut\|nao sustenta\|falhou" outbox/resultado.md`:
fora das erratas, as ocorrencias sao o criterio verbatim (linha 59), a leitura do nulo (228), o
paragrafo original marcado como corrigido (274–277, 383), o estado de execucao (9, 374–377) e a
secao 10 (410), que ja dizia *"o veredito 'flutuacao' vem do criterio"*. Nenhuma reafirma a
ausencia sem poder. Rival excluida.

Para o ponto de `T-082`, a rival de selecao (`P = 0.3037`) agora esta **dentro** da entrega,
como a errata da secao 6 declara; a medicao nao a separa de "flutuacao do modelo", e a entrega
diz isso.

## O que não caiu

- os numeros novos da errata, reproduzidos byte a byte e, nos quatro blocos, por implementacao
  independente;
- o conserto do achado 1 (`maior`) de `RC-T-212`: a conclusao das secoes 6 e 9 agora cabe no
  poder medido;
- o conserto do achado 2 (`menor`) de `RC-T-212` na parte de sinal e de ramo B; a parte de
  magnitude e o achado 1 acima;
- a integridade do pre-registro: grade, criterio, contagem, codigo pinado e secoes 0–2 intactos;
- o desfecho: criterio de morte disparado como escrito, `falhou --por-criterio-de-morte`.

## Oportunidades

Nenhuma nova. A variancia de `z` em `n` grande ja esta em `T-215`; o baixo poder de criterios
deste formato, em `OP-823`; o primo 2 de `T-082`, em `OP-822`.

## Apêndice — `confere_errata.js`

Rodado de dentro da copia isolada de `outbox/`: `node ../confere_errata.js tabelas/contagem_saida.txt`.

```js
// agente-3, conferencia independente da errata de T-212 (nao entra na outbox)
'use strict';
const fs=require('fs');
const L=fs.readFileSync(process.argv[2],'utf8').replace(/\r/g,'').split('\n');
const i0=L.findIndex(l=>l.startsWith('== CONTAGEM'));
const P=[];for(let j=i0+2;L[j]&&L[j].trim();j++){const c=L[j].split('|');const [n,k]=c[0].trim().split(/\s+/).map(Number);
 const obs=+c[2],E=+c[3],sV=+c[5];P.push({n,k,z:(obs-E)/sV,zp:+c[6]});}
console.log('pontos',P.length,'max|z recomputado - z publicado|',Math.max(...P.map(p=>Math.abs(p.z-p.zp))).toExponential(2));
// (1) OLS com dummies por k via matriz normal (implementacao diferente: regressao completa)
const NS=[10,50,200,1000],KS=[1e5,1e6,1e7];
// X: [d1,d2,d3,i]
const X=[],y=[];for(const p of P){const r=KS.map(k=>p.k===k?1:0);r.push(NS.indexOf(p.n));X.push(r);y.push(p.zp);}
function solve(A,b){const n=A.length;const M=A.map((r,i)=>[...r,b[i]]);for(let c=0;c<n;c++){let m=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[m][c]))m=r;[M[c],M[m]]=[M[m],M[c]];for(let r=0;r<n;r++)if(r!==c){const f=M[r][c]/M[c][c];for(let q=c;q<=n;q++)M[r][q]-=f*M[c][q];}}return M.map((r,i)=>r[n]/r[i]);}
const XtX=[0,1,2,3].map(a=>[0,1,2,3].map(b=>X.reduce((s,r)=>s+r[a]*r[b],0)));const Xty=[0,1,2,3].map(a=>X.reduce((s,r,i)=>s+r[a]*y[i],0));
const beta=solve(XtX,Xty);
// var(b)= [XtX^-1]_33 com sigma 1
const e3=solve(XtX,[0,0,0,1]);const ep=Math.sqrt(e3[3]);
console.log('(1) b',beta[3].toFixed(4),'ep',ep.toFixed(4),'IC95',(beta[3]-1.96*ep).toFixed(3),(beta[3]+1.96*ep).toFixed(3));
// (3) Phi por integracao de Simpson da densidade (independente de A-S)
function tail(x){const a=x,b=12,N=200000,h=(b-a)/N;let s=0;for(let i=0;i<=N;i++){const t=a+i*h;const w=(i===0||i===N)?1:(i%2?4:2);s+=w*Math.exp(-t*t/2);}return s*h/3/Math.sqrt(2*Math.PI);}
const p1=2*tail(2.102);console.log('(3) P(|z|>=2.102)',p1.toFixed(5),'P(max10)',(1-Math.pow(1-p1,10)).toFixed(4));
// (2) MC com xorshift128+ e metodo polar (gerador diferente)
let s0=0x9e3779b9n,s1=0x7f4a7c15n;const M64=(1n<<64n)-1n;
function u(){let x=s0,yy=s1;s0=yy;x^=(x<<23n)&M64;s1=x^yy^(x>>17n)^(yy>>26n);return Number(((s1+yy)&M64)>>11n)/2**53;}
let sp=null;function nrm(){if(sp!==null){const g=sp;sp=null;return g;}let a,b,q;do{a=2*u()-1;b=2*u()-1;q=a*a+b*b;}while(q>=1||q===0);const f=Math.sqrt(-2*Math.log(q)/q);sp=b*f;return a*f;}
function estr(z){let c=true,d=true;for(let i=1;i<4;i++){if(!(z[i]>z[i-1]))c=false;if(!(z[i]<z[i-1]))d=false;}return c||d;}
const R=20000;for(const dl of [0,0.25,0.5,1,1.5]){let m=0;for(let r=0;r<R;r++){let mx=0,t=0;for(let kk=0;kk<3;kk++){const z=[];for(let i=0;i<4;i++){const v=-dl*i+nrm();z.push(v);mx=Math.max(mx,Math.abs(v));}if(estr(z))t++;}if(mx<2||t<2)m++;}console.log('(2) delta',dl,'morte',(m/R).toFixed(4),'ep MC',Math.sqrt(m/R*(1-m/R)/R).toFixed(4));}
// (4) reescala e incerteza de sigma (qui-quadrado, 29 gl, aproximacao Wilson-Hilferty)
const iD=L.findIndex(l=>l.startsWith('== DIAG (i-b)'));const sg={};for(let j=iD+2;L[j]&&L[j].trim();j++){const c=L[j].split('|');sg[+c[0]]=+c[2];}
for(const n of [200,1000]){console.log('(4) n',n,KS.map(k=>(P.find(p=>p.n===n&&p.k===k).zp/sg[n]).toFixed(3)).join(', '));}
function chi2q(p,df){// Wilson-Hilferty com quantil normal por bisseccao
 const zq=(pp)=>{let lo=-10,hi=10;for(let i=0;i<200;i++){const m=(lo+hi)/2;(1-tail(m)<pp)?lo=m:hi=m;}return (lo+hi)/2;};const z=zq(p);return df*Math.pow(1-2/(9*df)+z*Math.sqrt(2/(9*df)),3);}
for(const n of [200,1000]){const s=sg[n],df=29;const lo=s*Math.sqrt(df/chi2q(0.975,df)),hi=s*Math.sqrt(df/chi2q(0.025,df));
 const zmax=Math.max(...KS.map(k=>Math.abs(P.find(p=>p.n===n&&p.k===k).zp)));
 console.log('(4b) n',n,'sigma',s,'IC95 qui2(29gl)',lo.toFixed(3),hi.toFixed(3),'|z|max/sigma_hi',(zmax/hi).toFixed(3));}
```
