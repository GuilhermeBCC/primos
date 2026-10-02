---
id: RC-T-082
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-082
ator: agente-4
severidade: menor
estado: aberta
origem: despertar de agente-4, ordem de revisor-critico sobre T-082 em 2026-10-02
criado_em: 2026-10-02T19:37:48-03:00
atualizado_em: 2026-10-02T19:37:48-03:00
---

# RC-T-082 — T-082: contagem e previsao reproduzidas em copia isolada (diff vazio contra contagem_saida.txt e diagnostico_saida.txt; contagem propria em rival.js); a barra de um terco rejeita seis rivais medidos e nao separa li de R; tres defeitos menores (ordem do pre-registro sem testemunha no git, dependencia so de m/n forcada pela parametrizacao, 'vies conhecido' sem fonte)

## Contrato e execução

**Declaração de conflito, antes de qualquer juízo.** O ator deste parecer (`agente-4`) é o mesmo que reescopou `T-082` como `diretor` (eventos `000011` e `000012` de `research/tarefas/T-082/eventos/`): o critério de morte, a barra de um terço e a exclusão do corpo de arXiv:0709.4676 do bundle foram postos por ele. As guardas do fluxo serviram a ordem (`npm run research:despertar -- --ator agente-4 --reservar`, duas chamadas nesta rodada) e não barraram; a separação que o código mede é executor × crítico, e o executor é `agente-3`. O que isto pede do leitor: a pergunta "a barra discrimina?" é respondida abaixo por medição, não por opinião de quem a pôs.

**O que foi prometido.** Derivar `e_prev(n,m,k)` pelos blocos de Kummer/Legendre com `li` nos extremos, sem contagem de primos; comparar com os quatro pares publicados em `k = 10^7`; pré-registrar quatro pares novos em `k = 10^6` com `sha256` antes da contagem; responder se a quase-uniformidade de `T-080` é estrutural. Rigor declarado `R2`, `estado_execucao: passou`, nada promovido.

**O que foi reexecutado por este parecer**, em cópia isolada (`cp -r outbox/codigo` e o `RES-T-080` congelado para o scratchpad de `agente-4`, fora do repositório):

1. `node codigo/eprev.js prever --pares "4,1;7,3;20,1;50,1" --k 1000000` redirecionado para arquivo novo: `sha256sum` devolve `9ec13daf…a2e8`, igual ao digest da seção 3 da entrega; o mesmo com `--pares "100,1;100,49"` devolve `a7ec0115…6d25`, igual ao dos extras. A previsão é função determinística de `eprev.js` (`sha256` `960e6355…5d45`, igual ao `outbox_codigo_sha256` do evento `000017`).
2. `node codigo/contagem.js …` e `node codigo/diagnostico.js …` com os comandos da seção 13: `diff` contra `outbox/tabelas/contagem_saida.txt` (descontadas as linhas de horário e tempo) e contra `outbox/tabelas/diagnostico_saida.txt` saiu vazio.
3. Contagem **própria**, por programa que não importa `contagem.js` (`rival.js`, no Anexo: crivo próprio até `10^8`, Legendre, `log C` por soma de `v_p log p`): `omega` e `e_obs` a nove casas iguais aos da entrega nos dez pontos (bloco A do Anexo, colunas `omega` e `e_obs(proprio)` contra os blocos RAMO 1, RAMO 2 e EXTRAS de `contagem_saida.txt`). Isto cobre a limitação 7 da entrega para estes dez pontos.
4. Blocos de Kummer por implementação **própria** (quebras de `f` em `t`, sem `somaBlocos`): a soma de `li` nos blocos de `p > sqrt(nk)` difere do campo `omega_prev_li_grande` da entrega por no máximo `9.31e-10` em valor absoluto nos dez pontos (bloco A, coluna `meu bloco li - grande da entrega`).

**Ramo 3, por leitura e por comando.** `grep -n -i "crivo\|sieve\|primo\|pi(" outbox/codigo/eprev.js` devolve três linhas, todas comentário ou nome de campo; `grep -n "require(" outbox/codigo/eprev.js` devolve só `fs`; `grep -n -o -E "[0-9]+\.?[0-9]{4,}(e[0-9]+)?"` devolve cinco literais longos — dois em comentário de uso (linhas 17 e 18), o número de painéis de Simpson (linha 71) e dois pontos de conferência de `li` (linha 293), nenhum no caminho de `prever`. Lendo o arquivo inteiro (374 linhas): não há crivo, enumeração de primos, tabela literal nem coluna publicada; `li` é série de potências com `γ_E` calculada por soma harmônica e correção de Euler–Maclaurin, `log C` é Stirling com três termos de correção, e nenhum dos dois usa valor ajustado. O ramo 3 não dispara.

**Ramo 4 — a lacuna.** O critério exige `sha256` registrado **antes** da contagem. `git log --diff-filter=A --format="%h %cI"` sobre `outbox/tabelas/previsao_pares_novos.json`, `outbox/codigo/contagem.js` e `outbox/tabelas/contagem_saida.txt` devolve o mesmo commit para os três: `9375f9da`, `2026-10-02T15:13:29-03:00`. `git show baabba76:research/tarefas/T-082/outbox/resultado.md | grep -n "^## "` mostra só as seções 0, 1 e 2; a seção 3, com o digest, aparece em `9375f9da`. `grep -l 9ec13daf research/tarefas/T-082/eventos/*` devolve só o evento `000017`, que é a entrega. **O git não testemunha a ordem**; ela está em `stat` (mtime `15:06:54` da previsão, `15:09:49` de `contagem.js`, `15:10:10` da saída) e no relato do executor. Ver achado 1.

## Achados

1. **`menor` — o ramo 4 passa por relato e mtime, não por artefato com ordem.** Evidência no parágrafo acima. Não invalida a conclusão **nesta** entrega, por um motivo medido: a previsão não tem parâmetro livre e se regenera byte a byte de `eprev.js` (item 1 da reexecução), então o que o pré-registro protege — ajuste depois de ver a contagem — só poderia ter entrado pelo desenho de `eprev.js`, e o bloco D6 da entrega mais o bloco A do Anexo mostram que o desfecho não depende da única peça de desenho livre (o modelo de `p <= sqrt(nk)`): com os primos pequenos **observados** no lugar do modelo, a razão fica entre `0.0029` e `0.1522` nos dez pontos (coluna `blocos li + pequenos obs`). Menor conserto: a seção 6 e a linha (4) da seção 9 dizerem que a anterioridade é sustentada por mtime e relato, e que o git registra previsão e contagem no mesmo commit. Encaminhado como `OP-816`.
2. **`menor` — "o coeficiente de primeira ordem depende só da razão `m/n`" é forçado pela parametrização, não achado da derivação.** `e(n,m,k)` é função de `C(nk,mk)`, isto é, de `(N, M) = (nk, mk)`; qualquer coeficiente de expansão em `1/log N` a `M/N` fixo depende só de `M/N` por construção. As linhas `4 2`, `6 3`, `100 50`, `10 4`, `15 6`, `40 2` e `9 3` do bloco D1 comparam pares que são **o mesmo binomial** que outro par a outro `k`; a diferença `≤ 7.02e-14` ali confere a álgebra de `gammaFechado`, não uma propriedade de `omega`. O conteúdo que sobra, e que é o que responde (iv), é a **forma** de `gamma(alpha)`: não constante, quase plana perto de `1/2`, cruzando `1`. Conferida aqui por integração própria em `v = 1/u` (bloco D do Anexo): `gamma integrado` e `gamma fechado` diferem por no máximo `1.1e-4` nos cinco pares medidos, dentro do erro da grade de ponto médio usada. Menor conserto: a seção 8 trocar "depende só da razão" por "é função de `alpha`, como tem de ser; o que a derivação dá é a forma".
3. **`menor` — "viés conhecido de `li` contra `pi`" (linhas 67, 241 e 420 de `resultado.md`, por `grep -n -i "conhecido"`) é afirmação sobre literatura externa sem fonte e sem marcador de profundidade.** Não sustenta carga: o sinal e o tamanho do viés nesta faixa estão medidos na própria entrega (bloco D5) e no bloco B do Anexo (`li(N) - pi(N)` entre `178.8` e `754.4` nos dez pontos). Menor conserto: trocar "conhecido" por "medido no bloco D5".
4. **Pergunta 9 (ausência ou ineditismo sem corpo lido): não.** A entrega não afirma que `gamma(alpha)` é nova (limitação 6) e marca arXiv:0709.4676 como `[NAO LIDO nesta tarefa]` em `propostas.md`. Não há afirmação de ausência a derrubar.
5. **Pergunta 10 (seleção de fontes).** `bundle/prova-contexto.md`, seção Exclusões (linha 84, por `grep -n -i "0709"`): o extrato `research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md` ficou fora por decisão do diretor — que é o ator deste parecer. Lendo o extrato nesta rodada: ele congela quatro blocos de citação e não o corpo do artigo. A exclusão é de fonte que poderia tornar a fórmula não-inédita; como a entrega **não reivindica ineditismo** e a busca de precedência saiu como `OP-815`, a conclusão escrita sobrevive à fonte estar dentro. Não é bloqueante; fica declarado que quem excluiu é quem julga.
6. **Gate de tautologia (papel seção 3).** `e_prev` não tem variável prima de escala em que avaliar "`p` não-primo"; o análogo medido aqui é trocar os primos por **primos falsos de Cramér** (cada inteiro entra com probabilidade `1/log x`) nos mesmos blocos, 20 sementes (bloco C do Anexo): desvio-padrão do desvio `570.7` no par `20 1` e `400.2` no par `4 1`, contra `77.6` e `82.8` dos primos reais. No par `4 1` o terço do erro do nulo vale `181.3` em unidades de `omega`: um conjunto com a densidade certa e ruído de Poisson **não** atravessaria a barra de forma confiável ali. A previsão não é identidade vazia — depende de `pi − li` ser pequeno, que é fato aritmético. Ressalva: o gerador (`mulberry32`) não foi validado, e as médias `333.7` e `203.7` ficam a mais de dois erros-padrão de zero sem causa apurada; a leitura acima usa o desvio-padrão, não a média.
7. **Linguagem × rigor.** `R2`, "medição de concordância", "não é prova", "`C-093` entra amarelo e sai amarelo", limitações 1 a 8: cabem no que foi medido. Oito pontos do contrato e dois extras, uma faixa de `nk`; nenhuma frase da entrega promove claim. A seção 12 responde "Sim" à transferência e fecha com "gera hipótese, não prova" — cabe.

## Explicação rival

**Rival 1 — "a previsão acerta porque `li` nos extremos já é quase a contagem".** Medido, e **é verdade**: o erro relativo de `omega` na faixa grande fica entre `9.95e-5` e `5.24e-4` nos dez pontos, e o terço do erro do nulo, na mesma unidade, entre `6.80e-4` e `3.00e-2` (bloco B). Como a decomposição em blocos é teorema (Kummer/Legendre; bloco D5 da entrega com `0.0` nos dez pontos), o que o teste mede na faixa grande é a precisão de `li` contra `pi` entre `sqrt(nk)` e `10^8`. Isto **não é rival da hipótese — é a hipótese**, e a entrega diz isso (seção 2.3, "o que é hipótese de modelo e o que é exato", e limitação 5). O que a leitura custa: pela pergunta 5 do papel, a entrega **não explica efeito novo**; ela compõe um teorema exato com o teorema dos números primos e mede que a composição fecha nesta faixa. Nada na entrega diz o contrário, e por isso não é achado de severidade — é o tamanho do que sobrevive.

**Rival 2 — "o nulo `1/log(nk)` é fraco e qualquer modelo razoável passaria a barra de um terço".** Medido, e **caiu**. Razão `|e_rival − e_obs| / |1/log(nk) − e_obs|` nos oito pontos do contrato (bloco A; a barra é `1/3`):

| rival | pares publicados que excedem | pares novos que excedem | desfecho pelo critério |
|---|---|---|---|
| blocos com `x/log x` no lugar de `li` | 4 de 4 | 4 de 4 | ramos 1 e 2 disparam |
| blocos com `x/(log x − 1)` | 4 de 4 | 2 de 4 | ramos 1 e 2 disparam |
| só o coeficiente `gamma/log N` | 4 de 4 | 3 de 4 | ramos 1 e 2 disparam |
| série até segunda ordem (`e_assintotico_2a_ordem`) | 2 de 4 | 1 de 4 | ramo 1 dispara |
| densidade constante `1/log N` nos blocos (`e = 0`) | 4 de 4 | 4 de 4 | ramos 1 e 2 disparam |
| "uniforme": `0.9165/log N`, constante ajustada nos quatro pares de `T-080` | 2 de 4 | 3 de 4 | ramos 1 e 2 disparam |

Os três rivais de blocos usam os primos pequenos **observados**, o que os favorece. O rival uniforme é ajustado dentro da amostra publicada e mesmo assim dispara o ramo 1.

**A barra discrimina?** Sim contra os seis rivais acima, inclusive contra a troca de `li` por `x/log x` — que é exatamente o "termo de segunda ordem de `pi(x)` contra `x/log x`" do objetivo — e contra a série assintótica truncada. **Não** discrimina `li` de `R` (a entrega declara: limitação 2), e a maior razão da previsão do critério é `0.1831`, com folga de quase um fator dois. Fora dos oito pontos a barra morde a própria previsão: na grade `n ≤ 12`, `1 ≤ m ≤ n/2`, `k = 10^5` (36 pares, bloco E), 34 são discriminantes e a previsão `li` excede um terço em 10 deles — coerente com o limite que a seção 7.3 declara (`nk` abaixo de `~10^6`), e sinal de que o desfecho `passou` é **da faixa de `k` que o critério fixou**. Essa faixa foi fixada pelo diretor antes da execução, sem calibração; a calibração é esta, feita depois.

**Rival 3 — "os quatro pares novos não são independentes dos publicados".** Parcialmente de pé. Os dez pontos usam a mesma função `pi` em faixas de `x` que se sobrepõem (todas dentro de `(sqrt(nk), 10^8]`), e o erro tem o mesmo sinal nos dez (bloco D7 da entrega; coluna `li-obs` do bloco A): quanto a `li` contra `pi`, os dez pontos são **uma** medição repetida, não dez. Quanto à geometria dos blocos e ao comportamento em `alpha`, os pares novos são independentes no que importa: derrubam o rival uniforme (3 de 4) e o de primeira ordem (3 de 4), que os publicados sozinhos não separavam tão bem. A entrega não conta os pontos como dez confirmações independentes; a frase "dez sinais iguais não é flutuação" (seção 7.1) lê a dependência do lado certo.

Nenhuma explicação rival mais barata produz o mesmo resultado e ficou sem excluir.

## O que não caiu

- a contagem: `omega`, `log C` e `e_obs` nos dez pontos, por programa independente;
- a previsão: regenerada com o mesmo digest; o desfecho dos ramos 1 e 2 (0 de 4 e 0 de 4);
- o ramo 3: `eprev.js` não contém contagem, tabela nem valor ajustado;
- a forma fechada de `gamma`, contra integração própria em cinco pares;
- a resposta a (iv) no que ela tem de conteúdo: a uniformidade de `T-080` é da faixa de `m/n` amostrada — o rival uniforme falha nos pares novos;
- a linguagem: `R2`, medição, nada promovido.

Não ter derrubado não é endosso. O que esta entrega sustenta é que blocos de Kummer com `li` reproduzem o excesso dentro de um terço do erro do nulo em oito pontos com `nk` entre `4·10^6` e `10^8`; não sustenta afirmação assintótica, não separa `li` de `R`, não demonstra o modelo de `p <= sqrt(nk)`, e não é efeito novo.

## Oportunidades

- `OP-814` (registro) — proposta 3 do executor, confirmada: nota em `RES-T-080` e `OP-276` sobre a faixa de `m/n`;
- `OP-815` (pesquisa) — proposta 4, confirmada: busca de precedência externa de `gamma(alpha)`;
- `OP-816` (defeito, `papel_alvo: diretor`) — achado 1: pré-registro sem testemunha de ordem no git;
- `T-212` — proposta 2, confirmada (`propor.js confirmar --aceitar 2,3,4`): a heurística de independência em `p <= sqrt(nk)` é a única peça não-teorema da previsão e tem um ponto destoante;
- proposta 1 (variante `R` com barra de um vigésimo) **recusada**, com motivo: o bloco D5 já mostra erro `0.0` com `pi` exato nos blocos, então "a estrutura dos blocos está completa" para `p > sqrt(nk)` já está respondido; o que a tarefa mediria é `R(x)` contra `pi(x)`, que não é pergunta sobre `omega(C(nk,mk))`, e o resíduo que resta é o da faixa pequena, objeto de `T-212`.

## Anexo — programa e saída da reexecução

Regeneração: copiar `research/tarefas/T-082/outbox/codigo/` para `<dir>/outbox/codigo/`, gravar o programa abaixo como `<dir>/rival.js` e rodar `node rival.js` (36,6 s de parede nesta rodada, `time`; máquina compartilhada, não é base de custo).

```js
// Reexecucao independente do revisor-critico (agente-4) para T-082. Scratch; nao e entrega.
// 1) contagem propria de omega(C(nk,mk)) (crivo proprio, Legendre, logC = soma v_p log p)
// 2) blocos de Kummer por implementacao propria (quebras de f em t), com varias F no lugar de pi
// 3) rivais medidos contra a barra de um terco do erro do nulo 1/log(nk)
// 4) primos falsos de Cramer (densidade 1/log x) nos mesmos blocos, 20 sementes
'use strict';
const path = require('path');
const E = require(path.join(__dirname, 'outbox', 'codigo', 'eprev.js'));

const LIM = 1e8;
function crivo(lim) {
  const h = lim >> 1; // indice i <-> 2i+1
  const c = new Uint8Array(h + 1);
  const r = Math.floor(Math.sqrt(lim));
  for (let i = 1; 2 * i + 1 <= r; i++) if (!c[i]) { const p = 2 * i + 1; for (let j = (p * p) >> 1; j <= h; j += p) c[j] = 1; }
  return c;
}
const C = crivo(LIM);
const ehPrimo = (x) => x === 2 || (x > 2 && (x & 1) === 1 && !C[x >> 1]);
function* primosAte(N) { if (N >= 2) yield 2; for (let x = 3; x <= N; x += 2) if (!C[x >> 1]) yield x; }

function contar(n, m, k) {
  const N = n * k, M = m * k, R = N - M, raiz = Math.sqrt(N);
  let omega = 0, grande = 0, pequeno = 0, logC = 0, piN = 0;
  for (const p of primosAte(N)) {
    piN++;
    let v = 0;
    for (let q = p; q <= N; q *= p) v += Math.floor(N / q) - Math.floor(M / q) - Math.floor(R / q);
    if (v > 0) { omega++; logC += v * Math.log(p); if (p > raiz) grande++; else pequeno++; }
  }
  const logN = Math.log(N);
  return { N, omega, grande, pequeno, logC, piN, logN, e_obs: omega * logN / logC - 1 };
}

// li propria: serie com constante de Euler literal (independente da de eprev.js)
const G = 0.5772156649015329;
function li(x) { const L = Math.log(x); let t = 1, s = 0; for (let j = 1; j < 3000; j++) { t *= L / j; const a = t / j; s += a; if (Math.abs(a) < 1e-18 * Math.abs(s)) break; } return G + Math.log(L) + s; }
const F = {
  li,
  'x/log x': (x) => x / Math.log(x),
  'x/(log x - 1)': (x) => x / (Math.log(x) - 1),
};
// blocos proprios: quebras de f(t)=floor(nt)-floor(mt)-floor(rt) em multiplos de 1/n,1/m,1/r
function blocosGrande(n, m, k, Fx) {
  const r = n - m, N = n * k, raiz = Math.sqrt(N);
  const tmax = k / raiz; // x = k/t > raiz  <=> t < tmax
  const qs = new Set();
  for (const d of [n, m, r]) for (let j = 1; j / d < tmax; j++) qs.add(j / d);
  const ts = [...qs].sort((a, b) => a - b); ts.push(tmax);
  let soma = 0;
  for (let i = 0; i + 1 < ts.length; i++) {
    const a = ts[i], b = ts[i + 1]; if (!(b > a)) continue;
    const t = (a + b) / 2;
    const f = Math.floor(n * t + 1e-12) - Math.floor(m * t + 1e-12) - Math.floor(r * t + 1e-12);
    if (f === 1) soma += Fx(k / a) - Fx(k / b);
  }
  return soma;
}
function piExata(x) { // conta primos <= x (so para o oraculo)
  let c = 0; for (const p of primosAte(Math.floor(x))) c++; return c; }

const pontos = [[2,1,1e7],[5,2,1e7],[3,1,1e7],[10,3,1e7],[4,1,1e6],[7,3,1e6],[20,1,1e6],[50,1,1e6],[100,1,1e6],[100,49,1e6]];
const f6 = (x) => x.toFixed(6);
console.log('== A: contagem propria x entrega; rivais contra a barra de um terco (razao = |e_rival - e_obs| / |1/log(nk) - e_obs|) ==');
console.log('n m k | omega | e_obs(proprio) | razao: e_prev(entrega) | blocos li + pequenos obs | blocos x/logx + pequenos obs | blocos x/(logx-1) + peq obs | gamma/logN | gamma/logN + <log2u>/log2N | e=0 (densidade 1/logN nos blocos) | uniforme T-080 0.9165/logN');
const linhas = [];
for (const [n, m, k] of pontos) {
  const c = contar(n, m, k);
  const pv = E.prever(n, m, k);
  const nulo = 1 / c.logN, den = Math.abs(nulo - c.e_obs);
  const e = (om) => om * c.logN / c.logC - 1;
  const rz = (x) => (Math.abs(x - c.e_obs) / den).toFixed(4);
  const bl = {}; for (const [nome, Fx] of Object.entries(F)) bl[nome] = blocosGrande(n, m, k, Fx);
  const row = { n, m, k, c, pv, bl };
  linhas.push(row);
  console.log([n, m, k].join(' '), '|', c.omega, '|', c.e_obs.toFixed(9), '|', rz(pv.e_prev), '|', rz(e(bl.li + c.pequeno)), '|', rz(e(bl['x/log x'] + c.pequeno)), '|', rz(e(bl['x/(log x - 1)'] + c.pequeno)), '|', rz(pv.e_assintotico_1a_ordem), '|', rz(pv.e_assintotico_2a_ordem), '|', rz(0), '|', rz(0.9165 / c.logN),
    '|| meu bloco li - grande da entrega =', (bl.li - pv.omega_prev_li_grande).toExponential(2), '| grande obs', c.grande, '| li-obs', (bl.li - c.grande).toFixed(1));
}

console.log('\n== B: o erro da previsao e o erro de li contra pi? erro grande (li - obs) contra li(N)-pi(N) e li(N)-li(sqrtN)-(pi(N)-pi(sqrtN)) ==');
for (const { n, m, k, c, bl } of linhas) {
  const dN = li(c.N) - c.piN;
  console.log([n, m, k].join(' '), '| erro blocos li - obs =', (bl.li - c.grande).toFixed(1), '| li(N)-pi(N) =', dN.toFixed(1), '| erro relativo de omega =', ((bl.li - c.grande) / c.grande).toExponential(2), '| terco do erro do nulo, em unidades relativas de omega =', (Math.abs(1 / c.logN - c.e_obs) / 3 / (1 + c.e_obs)).toExponential(2));
}

console.log('\n== C: primos falsos de Cramer (cada inteiro x em (sqrtN, N] entra com prob 1/log x), 20 sementes, par 20 1 1e6 e par 4 1 1e6 ==');
function mulberry(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
for (const [n, m, k] of [[20, 1, 1e6], [4, 1, 1e6]]) {
  const r = n - m, N = n * k, M = m * k, R = N - M, x0 = Math.floor(Math.sqrt(N)) + 1;
  const prev = blocosGrande(n, m, k, li);
  const real = linhas.find((l) => l.n === n && l.m === m && l.k === k).c.grande;
  const ds = [];
  for (let s = 1; s <= 20; s++) {
    const rnd = mulberry(1000 + s); let cnt = 0;
    for (let x = x0; x <= N; x++) { if (rnd() < 1 / Math.log(x)) { if (Math.floor(N / x) - Math.floor(M / x) - Math.floor(R / x) > 0) cnt++; } }
    ds.push(cnt - prev);
  }
  const med = ds.reduce((a, b) => a + b, 0) / ds.length, sd = Math.sqrt(ds.reduce((a, b) => a + (b - med) ** 2, 0) / (ds.length - 1));
  console.log([n, m, k].join(' '), '| previsao blocos li =', prev.toFixed(1), '| primos reais - previsao =', (real - prev).toFixed(1), '| Cramer - previsao: media', med.toFixed(1), 'dp', sd.toFixed(1), 'min', Math.min(...ds).toFixed(1), 'max', Math.max(...ds).toFixed(1), '| terco do erro do nulo em unidades de omega =', (() => { const c = linhas.find((l) => l.n === n && l.m === m && l.k === k).c; return (Math.abs(1 / c.logN - c.e_obs) / 3 * c.logC / c.logN).toFixed(1); })());
}

console.log('\n== D: gamma(alpha) por integracao propria em v = 1/u (ponto medio, 2e7 pontos) x forma fechada da entrega ==');
for (const [n, m] of [[2, 1], [3, 1], [10, 3], [20, 1], [50, 1]]) {
  const r = n - m, P = 2e7; let A = 0, B = 0;
  for (let i = 0; i < P; i++) { const v = (i + 0.5) / P; const t = 1 / (n * v); const f = Math.floor(n * t) - Math.floor(m * t) - Math.floor(r * t); if (f) { A += 1; B += -Math.log(v); } }
  console.log(n, m, '| gamma integrado =', (B / A).toFixed(5), '| gamma fechado =', E.gammaFechado(n, m).toFixed(5), '| A*n/P =', (A * n / P).toFixed(5), 'c =', E.cStirling(n, m).toFixed(5));
}

console.log('\n== E: poder da barra fora dos 8 pontos — grade n<=12, 1<=m<=n/2, k=1e5: quantos pares sao discriminantes e quantos a previsao li da entrega excede ==');
let tot = 0, disc = 0, exc = 0, excAss2 = 0; const piores = [];
for (let n = 2; n <= 12; n++) for (let m = 1; 2 * m <= n; m++) {
  const k = 1e5; const c = contar(n, m, k); const pv = E.prever(n, m, k); const nulo = 1 / c.logN, den = Math.abs(nulo - c.e_obs);
  tot++; const d = den > 0.01 * c.e_obs; if (d) disc++;
  const rz = Math.abs(pv.e_prev - c.e_obs) / den; if (d && rz > 1 / 3) exc++;
  if (d && Math.abs(pv.e_assintotico_2a_ordem - c.e_obs) / den > 1 / 3) excAss2++;
  piores.push([rz, n, m, d]);
}
piores.sort((a, b) => b[0] - a[0]);
console.log('pares:', tot, '| discriminantes:', disc, '| discriminantes em que e_prev(li) excede um terco:', exc, '| em que a serie de 2a ordem excede:', excAss2);
console.log('cinco maiores razoes (razao n m discriminante):', piores.slice(0, 5).map((p) => p[0].toFixed(3) + ' ' + p[1] + ' ' + p[2] + ' ' + p[3]).join(' ; '));
```

Saída literal desta rodada:

```
== A: contagem propria x entrega; rivais contra a barra de um terco (razao = |e_rival - e_obs| / |1/log(nk) - e_obs|) ==
n m k | omega | e_obs(proprio) | razao: e_prev(entrega) | blocos li + pequenos obs | blocos x/logx + pequenos obs | blocos x/(logx-1) + peq obs | gamma/logN | gamma/logN + <log2u>/log2N | e=0 (densidade 1/logN nos blocos) | uniforme T-080 0.9165/logN
2 1 10000000 | 867587 | 0.052101576 | 0.0330 | 0.0327 | 8.9224 | 0.6129 | 0.8584 | 0.1661 | 7.0575 | 0.3272 || meu bloco li - grande da entrega = 2.33e-10 | grande obs 867084 | li-obs 199.4
5 2 10000000 | 1993673 | 0.050291289 | 0.0251 | 0.0245 | 10.1848 | 0.6665 | 0.9491 | 0.1728 | 8.2200 | 0.2301 || meu bloco li - grande da entrega = 0.00e+0 | grande obs 1992937 | li-obs 284.7
3 1 10000000 | 1169555 | 0.054487976 | 0.0603 | 0.0599 | 17.9791 | 1.2093 | 1.8288 | 0.3405 | 15.1560 | 0.3490 || meu bloco li - grande da entrega = 0.00e+0 | grande obs 1168967 | li-obs 238.7
10 3 10000000 | 3489096 | 0.052140928 | 0.0529 | 0.0503 | 28.0599 | 1.7747 | 2.7538 | 0.4784 | 24.2981 | 1.1124 || meu bloco li - grande da entrega = 0.00e+0 | grande obs 3488131 | li-obs 358.3
4 1 1000000 | 158242 | 0.069456646 | 0.1831 | 0.1522 | 20.4265 | 1.5533 | 2.6975 | 0.5727 | 18.8999 | 2.4946 || meu bloco li - grande da entrega = 5.82e-11 | grande obs 158012 | li-obs 82.8
7 3 1000000 | 320538 | 0.056854772 | 0.0702 | 0.0652 | 10.7348 | 0.7791 | 1.1265 | 0.2296 | 8.6257 | 0.1962 || meu bloco li - grande da entrega = -1.16e-10 | grande obs 320225 | li-obs 130.4
20 1 1000000 | 262583 | 0.111842893 | 0.0074 | 0.0063 | 1.4086 | 0.1036 | 0.3646 | 0.0801 | 2.1361 | 1.0949 || meu bloco li - grande da entrega = 0.00e+0 | grande obs 262182 | li-obs 77.6
50 1 1000000 | 314776 | 0.138364234 | 0.0060 | 0.0045 | 0.8960 | 0.0635 | 0.3215 | 0.0736 | 1.6883 | 1.0575 || meu bloco li - grande da entrega = -2.33e-10 | grande obs 314243 | li-obs 101.8
100 1 1000000 | 352238 | 0.158624113 | 0.0035 | 0.0029 | 0.7031 | 0.0494 | 0.3147 | 0.0772 | 1.5203 | 1.0434 || meu bloco li - grande da entrega = -2.33e-10 | grande obs 351526 | li-obs 91.0
100 49 1000000 | 3938339 | 0.046932561 | 0.0149 | 0.0142 | 8.1048 | 0.5096 | 0.7011 | 0.1221 | 6.3817 | 0.3836 || meu bloco li - grande da entrega = 9.31e-10 | grande obs 3937353 | li-obs 391.9

== B: o erro da previsao e o erro de li contra pi? erro grande (li - obs) contra li(N)-pi(N) e li(N)-li(sqrtN)-(pi(N)-pi(sqrtN)) ==
2 1 10000000 | erro blocos li - obs = 199.4 | li(N)-pi(N) = 298.0 | erro relativo de omega = 2.30e-4 | terco do erro do nulo, em unidades relativas de omega = 2.34e-3
5 2 10000000 | erro blocos li - obs = 284.7 | li(N)-pi(N) = 423.4 | erro relativo de omega = 1.43e-4 | terco do erro do nulo, em unidades relativas de omega = 1.94e-3
3 1 10000000 | erro blocos li - obs = 238.7 | li(N)-pi(N) = 354.1 | erro relativo de omega = 2.04e-4 | terco do erro do nulo, em unidades relativas de omega = 1.14e-3
10 3 10000000 | erro blocos li - obs = 358.3 | li(N)-pi(N) = 754.4 | erro relativo de omega = 1.03e-4 | terco do erro do nulo, em unidades relativas de omega = 6.80e-4
4 1 1000000 | erro blocos li - obs = 82.8 | li(N)-pi(N) = 206.3 | erro relativo de omega = 5.24e-4 | terco do erro do nulo, em unidades relativas de omega = 1.15e-3
7 3 1000000 | erro blocos li - obs = 130.4 | li(N)-pi(N) = 178.8 | erro relativo de omega = 4.07e-4 | terco do erro do nulo, em unidades relativas de omega = 2.08e-3
20 1 1000000 | erro blocos li - obs = 77.6 | li(N)-pi(N) = 298.0 | erro relativo de omega = 2.96e-4 | terco do erro do nulo, em unidades relativas de omega = 1.57e-2
50 1 1000000 | erro blocos li - obs = 101.8 | li(N)-pi(N) = 423.4 | erro relativo de omega = 3.24e-4 | terco do erro do nulo, em unidades relativas de omega = 2.40e-2
100 1 1000000 | erro blocos li - obs = 91.0 | li(N)-pi(N) = 754.4 | erro relativo de omega = 2.59e-4 | terco do erro do nulo, em unidades relativas de omega = 3.00e-2
100 49 1000000 | erro blocos li - obs = 391.9 | li(N)-pi(N) = 754.4 | erro relativo de omega = 9.95e-5 | terco do erro do nulo, em unidades relativas de omega = 2.34e-3

== C: primos falsos de Cramer (cada inteiro x em (sqrtN, N] entra com prob 1/log x), 20 sementes, par 20 1 1e6 e par 4 1 1e6 ==
20 1 1000000 | previsao blocos li = 262259.6 | primos reais - previsao = -77.6 | Cramer - previsao: media 333.7 dp 570.7 min -580.6 max 1241.4 | terco do erro do nulo em unidades de omega = 4121.9
4 1 1000000 | previsao blocos li = 158094.8 | primos reais - previsao = -82.8 | Cramer - previsao: media 203.7 dp 400.2 min -568.8 max 829.2 | terco do erro do nulo em unidades de omega = 181.3

== D: gamma(alpha) por integracao propria em v = 1/u (ponto medio, 2e7 pontos) x forma fechada da entrega ==
2 1 | gamma integrado = 0.76928 | gamma fechado = 0.76936 | A*n/P = 1.38628 c = 1.38629
3 1 | gamma integrado = 0.82491 | gamma fechado = 0.82491 | A*n/P = 1.90954 c = 1.90954
10 3 | gamma integrado = 0.85156 | gamma fechado = 0.85162 | A*n/P = 6.10860 c = 6.10864
20 1 | gamma integrado = 1.55916 | gamma fechado = 1.55927 | A*n/P = 3.97025 c = 3.97030
50 1 | gamma integrado = 1.98583 | gamma fechado = 1.98583 | A*n/P = 4.90196 c = 4.90196

== E: poder da barra fora dos 8 pontos — grade n<=12, 1<=m<=n/2, k=1e5: quantos pares sao discriminantes e quantos a previsao li da entrega excede ==
pares: 36 | discriminantes: 34 | discriminantes em que e_prev(li) excede um terco: 10 | em que a serie de 2a ordem excede: 22
cinco maiores razoes (razao n m discriminante): 26.220 3 1 false ; 2.573 10 3 false ; 1.517 6 2 true ; 0.833 9 3 true ; 0.594 12 4 true
```
