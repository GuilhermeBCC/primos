---
id: RC-T-222
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-222
ator: agente-2
severidade: menor
estado: aberta
origem: revisao de merito de T-222
criado_em: 2026-10-08T14:12:09-03:00
atualizado_em: 2026-10-08T14:12:09-03:00
---

# RC-T-222 — c4(Gamma_p) de T-222 reproduz por terceira implementacao em 120 de 120 primos e NAO FECHA reproduz por posto exato proprio; o fator 60 e prova de incidencia de 3 linhas e o STATUS congelado ja o dava como fechado

## Contrato e execução

Revisor: `agente-2`, instruido a refutar. Entrega julgada: `research/tarefas/T-222/outbox/resultado.md`
(RES-T-222, executor `agente-4`), `outbox/codigo/` e `outbox/tabelas/`. A hipotese de fundo
(`preparacao_c6_w3_bloqueada.md`, "Teste minimo futuro") e de Guilherme Farias Lima; nada aqui
e fórmula de `c6` nem claim.

**Prometido** (`tarefa.md`): `c4(Gamma_p)` por duas implementacoes; identidade do fator 60
contra `c6` direto; `u_p`, `T5` como no STATUS congelado e `alpha` de `16.3.c.a`; posto e
colinearidades de `M_d`; ajuste exato `d = 0..3` com excesso; gate em `q` composto. Morte: os
quatro ramos de `tarefa.md`.

**Reproduzido por este revisor** (scratchpad da rodada `<scratchpad>/agente-2-T-222/`; todo
comando com `</dev/null`):

1. `sha256sum` dos cinco arquivos de `outbox/codigo/`: os cinco digests batem com RES-T-222 §11.
2. `g++ -O2 -std=c++17 c4gamma.cpp` e `c6direto.cpp` (WinLibs g++), as duas listas de `n` de
   `como-regenerar.md` §2 e `c4gamma` sobre elas: `cmp` contra `tabelas/c4cpp_primos.csv` e
   `tabelas/c4cpp_compostos.csv` → **identicos**.
3. `node ajuste.js` (autoteste: "FECHA 4 21 14 -1 0 (esperado ...)", "NAO FECHA (esperado NAO
   FECHA)") e `node executar.js --cpp-primos <meus csv> --cpp-compostos <meus csv> --c6
   ../tabelas/c6direto.csv --t095 <bundle>/dados-contagens.csv --saida <scratchpad>`, exit 0:
   `c4_gamma.csv`, `fator60.csv`, `ajuste.csv`, `nulo.csv`, `gate_contagens.csv`,
   `gate_formas.csv` **identicos** por `cmp`; `saida-executar.txt` difere so em duas linhas de
   tempo (11.4 s × 11.3 s; 12.5 s × 12.4 s, por `diff`). O `c6direto.csv` completo (~13 min)
   **nao** foi regenerado pelo binario do executor; foi conferido por implementacao propria
   (item 5) e por `c6direto` do executor em `p = 97, 113, 197, 401, 613` (mesmos valores do CSV).
4. **Implementacao propria de `c4(Gamma_p)`** (`proprio.js`, metodo distinto dos dois do
   executor: soma sobre arestas `{a,b}` de `Gamma` do numero de arestas em `N(a)∩N(b)`, dividida
   por 6; `u` pelo par impar/par; `T5` pela definicao de N-001 itens 10–12): `node posto.js
   tabelas/c4_gamma.csv` → `primos=120 divergencias_c4_contra_csv=0` (compara `c4G_js`,
   `c4G_cpp` e `T5`). Amostra impressa por `node proprio.js c4 97 101 109 113 197 401 1009 1601`:
   `c4 = 70, 0, 70, 105, 1470, 43680, 2278780, 15087051`, iguais ao CSV.
5. **`c6` proprio por transitividade de VERTICES** (`c6 = p·k5(N(0))/6`, contagem de 5-cliques no
   grafo dos residuos; nao passa por `Gamma` nem por arestas): `node proprio.js c6 97 113 197 401`
   → `10864, 22148, 945994, 116771200`, e `c6 809 1009` → `9709643888, 38628055536`, todos iguais
   a `tabelas/c6direto.csv` [relato: campo `"c6"` da saida JSON de `node proprio.js c6 ...` e
   coluna `c6P` de `grep -E "^(97|113|197|401|809|1009)," tabelas/c6direto.csv`, nesta rodada].
6. **Posto exato proprio** (Bareiss livre de fracoes em BigInt, codigo distinto de `ajuste.js`),
   mesma base `p^i·{1,u,u²,T5,α=2u}`, 120 primos: `posto(A) = 4,8,12,16,20,24` e `posto([A|y]) =
   5,9,13,17,21,25` para `d = 0..5` → NAO FECHA em todo `d`, igual a `ajuste.csv`. Controle
   positivo `y = c3(Gamma)`: NAO FECHA em `d = 0,1,2`, **FECHA em `d = 3, 4, 5`** (postos 16/16,
   20/20, 24/24). Sensibilidade `p >= 101` (109 primos): NAO FECHA em `d = 0..5`.

**Lacuna**: nenhuma entre prometido e medido. O ajuste foi alem do pedido (`d = 4, 5`), declarado
como extensao.

## Achados

### A1 (menor) — o fator 60 e dado como "nao provado", mas e prova de incidencia completa e o STATUS congelado ja o registra como provado

RES-T-222 §5 diz que o fator 60 "continua não provado aqui; a justificativa é a conta de
incidência ..., que é argumento, não teste", e §9 lista "prova do fator 60" como nao medido. Duas
coisas:

- a conta e uma demonstracao, e cabe em tres linhas: `P_p` e arco-transitivo (as maps
  `x ↦ ax + b`, `a` quadrado, preservam `χ(x − y)` e levam qualquer aresta ordenada em qualquer
  outra); logo toda aresta esta no mesmo numero `c4(Gamma_p)` de 6-cliques (6-cliques que contem
  `{0,1}` ↔ 4-cliques no vizinho comum); dupla contagem dos pares (aresta, `K_6`) da
  `15·c6 = (p(p−1)/4)·c4(Gamma_p)`. Isto e argumento do revisor, conferivel por leitura; nao o
  apresento como fato do repositorio;
- `STATUS_GLOBAL_POS_512.md` congelado no bundle ja registra: l.304–308 ("S1-236 provou e auditou
  a normalizacao ... por dupla contagem de incidencias (aresta, K_6)"), l.479–486 ("Status:
  fechada localmente por dupla contagem") e l.530 ("/60 esta fechado para K_6") — linhas por
  `grep -n -E "/60" STATUS_GLOBAL_POS_512.md`. A entrega nao reivindica ineditismo (a pergunta 9
  nao dispara), mas a afirmacao "nao provado" contradiz a fonte congelada que ela propria leu e
  nao a cita. A `tarefa.md` chamou o fator de "hipotese a conferir"; a conferencia de 81/81 e
  valida e passa a ser controle, nao a unica sustentacao.

Nao altera conclusao nenhuma (o fator 60 foi conferido de qualquer modo). **Menor conserto**: em
§5 e §9, trocar "nao provado" por "provado por dupla contagem (STATUS l.304–308, S1-236);
conferido aqui em 81/81" — ou declarar por que a prova de S1-236 nao e aceita.

### A2 (menor) — o controle CM com `α` e vazio por construcao, e a entrega o diz; registro so para o lab

`ψ((π)) = π²` com `π ≡ 1 mod (2)` (isto e, `A` impar, `B` par) e caractere de Hecke de `Q(i)`
bem definido: as unidades de `Z[i]/(2)` sao `{1, i}`, e `(−π)² = π²`; tipo no infinito 2 da peso
3, condutor `(2)` de norma 4 e `|disc Q(i)| = 4` dao nivel 16. Entao `α(p) = π² + π̄² =
2(A² − B²) = 2u_p` e **identidade**, nao achado: o "controle CM" mede `u` de novo. RES-T-222 §3.1
ja declara isso ("por construção", "redundante com u"), e o STATUS congelado l.533 registra
`J(p)=2u_p` como dependencia. Que `η(4z)^6` seja o rotulo LMFDB `16.3.c.a`: **[NAO LIDO]** por
este revisor tambem (sem rede); o primeiro coeficiente `a(5) = −6 = 2·(1 − 4)` e coerente com o
que `executar.js` imprime, mas o rotulo nao foi conferido. Nao altera a conclusao: com ou sem
`α`, o posto e o veredito sao os mesmos. **Menor conserto**: nenhum na entrega; o lab nao deve
contar o "controle CM" como evidencia independente.

## Explicação rival

1. **Erro de dado** (um `c4` errado faria `posto([A|y]) = posto(A)+1` espurio). Excluida: tres
   implementacoes por tres metodos concordam nos 120 primos (item 4), e `c4` esta ligado a uma
   contagem de `c6` que nao passa por `Gamma` por dois metodos distintos (o do executor, por
   arestas ordenadas; o deste revisor, por transitividade de vertices) — item 5, e a extensao
   abaixo.
2. **Erro do ajustador** (aritmetica, pivoteamento). Excluida: segundo codigo de posto, BigInt
   exato, reproduz todos os postos, e o controle positivo `c3` fecha exatamente onde deve.
3. **Efeito de borda em `p` pequeno** (uma forma valida so para `p >= p0`). Excluida ate onde a
   faixa permite: `p >= 101` (109 primos) e `p >= 401` (83 primos, `node sondas.js`) dao NAO FECHA
   em todo `d`.
4. **Dependencia por classe de `p` mod 8** (tipo `(2/p)`, que aparece em contagens de `K_4` em
   Paley). Excluida: separar `p ≡ 1` e `p ≡ 5 mod 8` (57 e 63 primos, `d = 0..4`) e multiplicar a
   base por `{1, (2/p)}` (`d = 0..5`) continuam NAO FECHA (`node sondas.js`).
5. **Grau maior em `(u, T5)`**: acrescentar `u³, u·T5, T5²` (`d = 0..5`) continua NAO FECHA
   (`node posto.js`, ultima bateria). A frase de RES-T-222 §6 "o que falta nao e grau: e pelo menos
   um gerador aritmetico fora desse conjunto" e literalmente correta e as sondas 4–5 a reforcam;
   elas nao sao condicao deste parecer, sao registro para `T-223` (OP-867).

Gate de tautologia (§3 do papel): nao ha forma fechada de `c4` a avaliar; o gate rodou e a forma
de controle (`c3`) falha em 72/72 `q` compostos avaliaveis (`gate_formas.csv`, reproduzido
identico).

## O que não caiu

- `c4(Gamma_p)` nos 120 primos e nos 170 compostos (estes ultimos so pela concordancia
  JS/C++ do executor, reproduzida em C++ por `cmp`; a implementacao propria nao foi rodada em `q`
  composto).
- Fator 60 em 81/81 primos ate 1009 [relato: `tabelas/fator60.csv` reproduzido identico por `cmp`]; e, **alem do que a entrega mediu**, nos 39 primos de
  `(1009, 1601]` por `c6` proprio (transitividade de vertices) contra o `c4` proprio:
  `fator60 p in (1009,1601]: confere 39 falha 0` (saida de `node proprio.js c6 $(cat grandes.txt)`
  seguida da comparacao `60·c6 = p(p−1)·c4` em BigInt, 20 min de parede). O fator 60 fica
  conferido nos 120 primos da faixa, nao so em 81.
- `posto([A|y]) = posto(A) + 1` em `d = 0..5`: NAO FECHA, em aritmetica exata, por dois codigos.
- Controle positivo `c3` fecha em `d = 3` com os coeficientes de `S_512/3072`; controle nulo 0/20
  (`nulo.csv` reproduzido identico, mesmas seeds).
- Criterio de morte, ramo a ramo: (1) as implementacoes concordam — nao dispara; (2) nao ha FECHA
  de `c4` — nao dispara; (3) o fator 60 nao falha em `p` conferido — nao dispara; (4) os codigos
  so leem os arquivos passados por argumento (`grep -n -E "exploratorio|dossie|readFileSync|argv"
  outbox/codigo/*.js`: unico `readFileSync` em `executar.js` l.35, sobre os CSV de `--cpp-*`,
  `--c6`, `--t095`) — nao dispara.
- Pergunta 10 (selecao de fontes): as exclusoes de `bundle/prova-contexto.md` (`exploratorio_c6/`,
  dossies de `c6`, `w3_langlands/`, `teorias/*c4_gamma_v1.md`) nao mudariam o veredito de posto,
  que e fato aritmetico sobre os 120 valores recontados; o STATUS congelado (l.585–586, S1-274;
  S1-286) ja registrava falhas de modelos em `1,p,u,p²,pu,u²` para residuos parciais de `c4` — a
  entrega nao reivindica ineditismo do NAO FECHA, entao isso nao e achado.

Rigor R2 declarado e adequado: contagem exata, duas escalas de conferencia, nenhuma prova formal
de NAO FECHA alem da faixa.

## Oportunidades

- **OP-867** (registro, `papel_alvo: agente-cientifico`): as cinco sondas de posto que nao fecham
  (`u³, uT5, T5²`; `{1,(2/p)}`; classes mod 8; `p >= 401`), para o pre-registro de `T-223` nao
  gastar o gerador unico nelas.
- Decisao de proposta: a unica proposta de `outbox/propostas.md` foi **aceita** e virou `T-223`
  (`propor.js confirmar --aceitar 1`): tem criterio de morte, e desta pesquisa, e nasce do NAO
  FECHA em `d <= 5` medido aqui.
