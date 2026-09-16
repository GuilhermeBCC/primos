---
id: bundle:561d8768-2ffa-48e8-9f63-1cd5bde11575:resultado
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-2
tarefa_id: T-162
---

# RES-T-162 — replay de RES-T-105 com `horas()` a 3 casas

## 0. Proveniência e o que está fixo

Réplica de `RES-T-105` (bundle) sobre a cadeia congelada de T-114
(`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B, 114
tarefas — conferido pelo próprio programa, portão de entrada). Instrumento: `vazaoAsOf` de
`replay.js` (T-106), `sha256` `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a`
— também conferido pelo portão de entrada do programa, e a cópia verbatim confirmada pelo
extrator canônico (`vazaoAsOf`: 2980×2980 bytes IDÊNTICOS; `mediana`: 187×187 IDÊNTICOS; a linha
`const horas =` original: 56×56 IDÊNTICOS; `const GRADE_W =`: 41×41 IDÊNTICOS — saída de P1,
seção 0.2).

`outbox/codigo/varredura-estados.js` é a cópia byte-a-byte de
`bundle/arquivos/research/tarefas/T-105/outbox/codigo/varredura-estados.js` (`sha256`
`88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`, conferido antes de rodar) —
essa é P1, sem nenhuma alteração. `varredura-estados-p2.js` (`sha256`
`fe6c5cdbf7d62d181214ed9c0df3ff3864c21896da5fe7adab5ce829632ad581`) muda **uma linha**: `const
horas = (ms) => Math.round((ms / HORA) * 10) / 10;` vira `Math.round((ms / HORA) * 1000) /
1000;`. `varredura-estados-p3.js` (`sha256`
`6be9993bdd5d5ccb86d3f8b6a7275e7880b4140a7c61f05c19212dd132959f4b`) muda essa mesma linha **e**
o `T` do ponto de 15/ago em `PONTOS`, de `2026-08-15T04:15:00Z` para `2026-08-15T16:16:00Z`
(§3.2 das instruções — fato já medido por `RC-T-105` achado 1, aplicado aqui, não recalculado).
Nenhuma outra constante, ponto, `W`, `RAZAO_MIN` ou `N_MIN` foi tocada nas três passagens.
Cabeçalho de proveniência declarado no topo de cada `.js` copiado.

**Duas fontes `maior` seguem abertas e alcançam este objeto sem bloquear a montagem**
(instruções §9): `RC-T-047` contra `RES-T-047` (define os oito `PONTOS`) e `RC-T-114` contra a
cadeia congelada. Se qualquer uma derrubar sua fonte, os oito `PONTOS` ou a cadeia mudam de
definição e este resultado cai junto.

`RC-T-105` (bloqueante, hoje `resolvida` por transporte à fila — o texto de `RES-T-105`
continua byte-idêntico) traz dois achados que alcançam este bundle: achado 1 (`T` de 15/ago
adiantado 12h01, tratado em §3.2/§5 abaixo) e achado 2 (`OP-650`, denominador simétrico
`media_horas_fechadas` nunca lido — **não medido aqui**, por ser ortogonal à resolução; ver §7).

## 1. Ground truth de P1 — reprodução byte a byte antes de qualquer número novo

P1 é a passagem original (1 casa), sem nenhuma modificação. Executada com
`node outbox/codigo/varredura-estados.js > outbox/tabelas/medicao-p1.txt`.

| | valor obtido | valor citado por `RC-T-105` (bundle) | confere |
|---|---|---|---|
| `sha256` da saída | `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827` | `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827` | **SIM** |
| tamanho da saída | 17.338 B | 17.338 B | **SIM** |

**P1 reproduz `RES-T-105` byte a byte, por digest.** A conferência sustenta que a cópia e a
montagem estão corretas; os números abaixo, de P2 e P3, valem.

## 2. Pré-registro (papel §2, instruções §5)

- **Hipótese:** se as 14 travessias não-top-1 de `RES-T-105` são, ao menos em parte, artefato do
  piso de 0,1h de `horas()`, então recomputar com `horas()` a 3 casas faz pelo menos uma delas
  deixar de cruzar o limiar, porque uma razão `r = 2,00` exata construída por dois valores no
  piso é sensível ao arredondamento de um jeito que uma razão entre valores distantes do piso
  não é.
- **Predição:** das 8 travessias com `media_horas <= 1h`, pelo menos uma deixa de cruzar sob P2;
  das 6 restantes (`media_horas > 1h`), nenhuma deveria mudar de lado.
- **Contaminação do pré-registro, declarada:** os nomes e valores das 14 travessias já estavam
  publicados em `RES-T-105` secções 5 e 7.1 (fonte deste bundle) antes desta tarefa — a predição
  não é cega quanto a quais travessias são candidatas, só quanto ao resultado de cada uma.
- **Critério de sucesso:** apoiada se ao menos uma das 14 deixar de cruzar sob P2.
- **Critério de morte (tarefa.md, integral):** se as 14 sobreviverem TODAS, a hipótese de
  artefato cai; se ZERO sobreviverem, `RES-T-105` mediu piso do instrumento e não fluxo. A
  tarefa em si só falha se P1 ou P2 não rodarem sob a mesma cadeia congelada.
- **Rigor pretendido:** R2.

## 3. Resultado de P2 (governante) — quantas das 14 sobrevivem

P2 = `horas()` a 3 casas, os oito `PONTOS` **exatamente como `RES-T-105` os usou**, incluindo o
`T` de 15/ago original (`2026-08-15T04:15:00Z` — instruções §3.2: trocar `T` seria medir outra
varredura). Executada com `node outbox/codigo/varredura-estados-p2.js >
outbox/tabelas/medicao-p2.txt`, `sha256` da saída
`e402f409cb9a0b2c3152baba008838ce9e101b65cdb147b732e15edb9969a1cc` (18.914 B).

Conferência célula a célula das 14 travessias nomeadas em `RES-T-105` secção 5, por leitura
direta de `espera_por_estado` e `razao()`/`cruza()` exportados pelos dois módulos (interface
reutilizável, ver rodapé de cada `.js`):

| ponto | estado | no piso? | P1 `media_h` | P1 `r` | P2 `media_h` | P2 `r` | sobrevive sob P2? |
|---|---|---|--:|--:|--:|--:|---|
| 14/ago | resultado_entregue | não | 2,4 | 2,25 | 2,392 | 2,24 | **sim** |
| 14/ago | contexto_pronto | **sim** | 0,2 | 2,00 | 0,178 | 2,42 | **sim** |
| 14/ago | reivindicada | **sim** | 0,2 | 2,00 | 0,165 | 2,22 | **sim** |
| 15/ago | resultado_entregue | não | 2,5 | 2,04 | 2,483 | 2,07 | **sim** |
| 15/ago | reivindicada | **sim** | 0,2 | 2,00 | 0,155 | 2,31 | **sim** |
| 16/ago | contexto_pronto | não | 3,7 | 1,59 | 3,675 | 1,61 | **sim** |
| 16/ago | em_revisao | não | 2,4 | 1,79 | 2,444 | 1,76 | **sim** |
| 18/ago | em_conformidade | não | 1,5 | 1,60 | 1,497 | 1,57 | **sim** |
| 18/ago | montando_contexto | **sim** | 0,6 | 3,17 | 0,569 | 3,35 | **sim** |
| 18/ago | reivindicada | **sim** | 0,2 | 2,00 | 0,196 | 1,89 | **sim** |
| 19/ago | montando_contexto | **sim** | 0,5 | 3,00 | 0,534 | 2,83 | **sim** |
| 19/ago | reivindicada | **sim** | 0,3 | 2,67 | 0,324 | 2,53 | **sim** |
| 19/ago (vivo) | bloqueada | não | 11,6 | 2,62 | 11,62 | 2,62 | **sim** |
| 19/ago (vivo) | reivindicada | **sim** | 0,3 | 2,00 | 0,308 | 1,98 | **sim** |

**14 de 14 sobrevivem, incluindo as 8 no piso de 0,1h.** Nenhuma delas cai abaixo de
`RAZAO_MIN = 1,5` sob resolução fina — a mais próxima do limiar é `reivindicada` em 18/ago,
`r = 1,89`, ainda 0,39 acima do corte.

**Critério de sucesso: NÃO satisfeito** (zero das 14 deixaram de cruzar). **Critério de morte:
DISPAROU no extremo "TODAS sobrevivem"** — pelo pré-registro de `tarefa.md`, isso significa que
**a resolução não era a causa das 14 travessias não-top-1**, e a hipótese de artefato de
quantização cai. Registro a medição e paro aqui (instruções, "SE O CRITÉRIO DE MORTE
DISPARAR"): a transição terminal com `--por-criterio-de-morte` é do `revisor-critico`.

## 3.1 Controle de identidade do TOP-1 (instruções §3.4, obrigatório)

`espera_por_estado` é ordenado por `horas` (soma vitalícia) e `gargalo = espera[0]` é o TOP-1
que a secção 3 (critério de morte) compara contra o conjunto que cruza — chave de ordenação
candidata ao mesmo confundimento que T-120 mediu noutro instrumento (`.sort` estável + empate a
1 casa escondendo troca de identidade a 3 casas).

| ponto | TOP-1 sob P1 | TOP-1 sob P2 | idêntico? |
|---|---|---|---|
| 12/ago | criada | criada | sim |
| 13/ago | criada | criada | sim |
| 14/ago | criada | criada | sim |
| 15/ago | criada | criada | sim |
| 16/ago | criada | criada | sim |
| 18/ago | criada | criada | sim |
| 19/ago | criada | criada | sim |
| 19/ago (vivo) | criada | criada | sim |

**Idêntico nos 8 pontos.** Esperado, dada a folga: as somas vitalícias observadas têm folgas de
dezenas a centenas de horas entre o primeiro e o segundo colocado (ex.: 785h de `criada` contra
33,5h do segundo em 14/ago, `medicao.txt` T-105 secção 2), muito acima do piso de 0,1h que a
resolução move. Sem confundimento de TOP-1 aqui.

`paradas.sort((a, b) => b.horas - a.horas)` também usa `horas()`, mas — conferido lendo `main`
— `paradas` não alimenta `cruza`, `razao` nem `gargalo` em lugar nenhum do programa. Nenhuma
medição sobre `paradas` foi necessária.

## 4. P3 — o efeito do `T` de 15/ago, separado do efeito da resolução (instruções §3.2)

P3 = mesma troca de resolução de P2, mais o `T` de 15/ago corrigido para
`2026-08-15T16:16:00Z` (o único ponto e a única mudança adicional — os outros sete `PONTOS`
ficam como estão). Executada com `node outbox/codigo/varredura-estados-p3.js >
outbox/tabelas/medicao-p3.txt`, `sha256` da saída
`1e1724cb5be374b23a7c8645b7ae12116392d44def9b107d2c8b729667d97e5d` (18.762 B). Diff linha a
linha contra P2 confirma que **só o ponto de 15/ago muda** — os outros sete blocos da secção 2
são byte-idênticos entre P2 e P3 (a única outra diferença é a soma agregada da secção 3, que
muda porque a contagem de 15/ago muda: `19` sob P2, `18` sob P3).

Ground truth de `criada` sob P3, no `T` corrigido: `horas=807,964` (arredonda a 808,0 na
primeira casa), `passagens=41`, `media_horas=19,706` (arredonda a 19,7) — bate com
`RES-T-047 secção 4` (`horas=808, passagens=41, media=19,7`), consistente com `RC-T-105`
achado 1 (30 de 30 células batem no `T` corrigido, contra 9 de 30 no `T` original).

Conjunto que cruza em 15/ago, P2 (`T` original) × P3 (`T` corrigido):

| passagem | `T` | conjunto que cruza |
|---|---|---|
| P2 | `2026-08-15T04:15:00Z` (errado, 12h01 adiantado) | {criada, resultado_entregue, reivindicada, em_revisao, executando} |
| P3 | `2026-08-15T16:16:00Z` (calibrado) | {criada, resultado_entregue, reivindicada, executando} |

**Efeito isolado da correção de `T` (P2 → P3, resolução fixa em 3 casas): `em_revisao` deixa de
cruzar; nenhum estado passa a cruzar.** As duas travessias NOMEADAS de 15/ago no pré-registro
(`resultado_entregue`, `reivindicada`) sobrevivem sob P2 e sob P3 — a correção de `T` não muda a
resposta ao critério de morte desta tarefa. `em_revisao` em 15/ago não é uma das 14 do
pré-registro (não aparece em `RES-T-105` secção 5, só passou a cruzar em 15/ago sob P2 — ver
§5); sua queda ao corrigir `T` é reportada aqui por completude, não porque decida a contagem de
"8 das 14" de `RES-T-105` secção 7.1. Essa decisão é mérito e cabe ao `revisor-critico`.

## 5. Anomalia: 5 travessias NOVAS aparecem só sob resolução fina, fora das 14 nomeadas

O conjunto que cruza cresce em três pontos sob P2 além das 14 rastreadas — não é o que o
critério de morte mede, mas é o tipo de padrão que o papel §7 pede para não silenciar:

| ponto | estado | P1 `media_h` | P1 `r` | P1 cruza? | P2 `media_h` | P2 `r` | P2 cruza? |
|---|---|--:|--:|---|--:|--:|---|
| 14/ago | em_revisao | 0,1 | 1,00 | não | 0,064 | 2,34 | **sim** |
| 14/ago | executando | 0,0 | — (indefinido) | não | 0,030 | 2,27 | **sim** |
| 15/ago | em_revisao | 0,1 | 1,00 | não | 0,084 | 1,79 | **sim** |
| 15/ago | executando | 0,0 | — (indefinido) | não | 0,047 | 2,21 | **sim** |
| 16/ago | executando | 0,1 | 1,00 | não | 0,062 | 1,65 | **sim** |

Mecanismo: sob 1 casa, `media_horas` desses estados arredonda para `0,1` (fazendo `r` arredondar
exatamente a `1,00`, abaixo de `RAZAO_MIN`) ou para `0,0` (`r` indefinido, `linha.media_horas >
0` falha e `razao()` retorna `null`) — nos dois casos a travessia fica invisível ao instrumento
de 1 casa. Sob 3 casas o valor real (0,030–0,084h) aparece e `r` fica bem acima de 1,5. **Isto é
o mesmo mecanismo da hipótese desta tarefa, na direção oposta**: em vez de uma razão espúria de
`2,00` sumir com resolução fina, cinco razões reais ficavam escondidas atrás do piso de
arredondamento. Não estavam entre as 14 travessias que `RES-T-105` nomeou porque `RES-T-105`,
rodando só a 1 casa, nunca as viu cruzar. Não decide nada sobre a contagem "8 das 14" — é
achado novo, e registro-o aqui em vez de abrir oportunidade separada porque nasce direto da
medição desta tarefa e o `revisor-critico` já vai ler este documento.

## 6. Controles do papel secção 4 — não se aplicam (instruções §7)

Não há medição de dependência aqui (nem correlação, nem informação mútua, nem R², nem
qui-quadrado): a pergunta é se uma razão pré-definida cruza um limiar fixo sob duas resoluções
do mesmo instrumento, sobre a mesma entrada determinística. Shuffle, jitter e sensibilidade a
binning não têm objeto. O controle aplicável é o de identidade do TOP-1 (§3.1 acima), dedutivo
e sem seed — não é um dos três do papel §4.

## 7. O que esta tarefa não mede

`OP-650` (`RC-T-105` achado 2): `varredura-estados.js:124` já calcula `media_horas_fechadas`
(denominador simétrico, só passagens fechadas) e nunca lê esse campo. Isso é ortogonal à
resolução de `horas()` e não foi recomputado aqui — trocar o denominador seria outra variável.
Cito a existência dele como contexto sobre a robustez da baseline de "14 travessias": mesmo
com a resolução isolada como causa única e rejeitada nesta tarefa, o denominador simétrico
continua como uma segunda fonte de variação não testada sobre o mesmo conjunto.

## 8. Classificação

**Execução: passou.** Os oito pontos rodaram sob as duas resoluções (P1, P2) e sob a correção
de `T` (P3), todos sobre a mesma cadeia congelada, com ground truth de P1 conferido por digest
antes de qualquer número novo. "Passou" significa que a execução satisfez o critério
pré-registrado — não que a hipótese foi confirmada.

**Hipótese: REJEITADA pelo critério de morte pré-registrado.** As 14 travessias não-top-1 de
`RES-T-105` sobrevivem integralmente sob `horas()` a 3 casas, incluindo as 8 que estavam no piso
de 0,1h. A resolução de `horas()` não era a causa dessas 14 travessias; `RES-T-105` mediu fluxo,
não piso do instrumento, nesse recorte. Isto é resposta, não falha da tarefa — o critério de
morte previa exatamente esta leitura para o extremo "todas sobrevivem".

**Limitações:** (a) `RC-T-047` e `RC-T-114`, `maior` e abertas, alcançam os oito `PONTOS` e a
cadeia sem bloquear esta montagem — se resolvidas contra a fonte, este resultado herda a
mudança; (b) `OP-650` (denominador simétrico) não testado, §7; (c) a correção de `T` em 15/ago
(§4) muda o conjunto que cruza naquele ponto só para `em_revisao`, um estado fora das 14
nomeadas — não decide a contagem "8 das 14" de `RES-T-105` secção 7.1, isso é mérito do
`revisor-critico`; (d) as 5 travessias novas da §5 são achado, não pré-registro — não têm
critério de sucesso/morte próprio, e não alteram o veredito do critério de morte desta tarefa,
que é definido só sobre as 14 nomeadas.

## 9. Transferência

A estrutura abstrata deste resultado se aplica a outra frente? **Sim.** Estrutura abstrata: uma
razão calculada sobre dois valores próximos do piso de arredondamento de um instrumento pode (a)
produzir um cruzamento espúrio que desaparece com resolução fina (a hipótese original desta
tarefa — refutada aqui) ou (b) esconder um cruzamento real que só aparece com resolução fina
(§5 — confirmado aqui). Frentes candidatas: qualquer instrumento de `research/ferramentas/` que
arredonde antes de comparar contra um limiar fixo — `retrospectiva.js` já é o alvo direto (T-120
já testou a mesma constante `horas()` sobre outro objeto, `C1`/`A`/`Q`). Custo real de testar:
baixo — é a mesma receita de duas passagens sobre entrada congelada já demonstrada aqui e em
T-120, sem dado novo. Risco de falsa analogia: instrumentos cujo denominador não pode chegar
perto de zero (por exemplo contagens inteiras, não somas de milissegundos) não têm o mesmo modo
de falha — a estrutura só se aplica onde o valor bruto pode ficar na ordem de grandeza do piso
de arredondamento.

## Arquivos

- `outbox/codigo/varredura-estados.js` — P1, cópia byte-a-byte, `sha256`
  `88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84`
- `outbox/codigo/varredura-estados-p2.js` — P2, `sha256`
  `fe6c5cdbf7d62d181214ed9c0df3ff3864c21896da5fe7adab5ce829632ad581`
- `outbox/codigo/varredura-estados-p3.js` — P3, `sha256`
  `6be9993bdd5d5ccb86d3f8b6a7275e7880b4140a7c61f05c19212dd132959f4b`
- `outbox/tabelas/medicao-p1.txt` — saída de P1, `sha256`
  `621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827`
- `outbox/tabelas/medicao-p2.txt` — saída de P2, `sha256`
  `e402f409cb9a0b2c3152baba008838ce9e101b65cdb147b732e15edb9969a1cc`
- `outbox/tabelas/medicao-p3.txt` — saída de P3, `sha256`
  `1e1724cb5be374b23a7c8645b7ae12116392d44def9b107d2c8b729667d97e5d`
