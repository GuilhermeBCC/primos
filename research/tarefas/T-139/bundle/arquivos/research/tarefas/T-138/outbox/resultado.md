---
id: RES-T-138
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-138
ator: arquiteto
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-138 — camada 1: todo número do efeito tem de aparecer numa citação do próprio método

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou.

---

## 0. Declaração de papel

**Executor == montador**, por ordem direta, registrado no evento de montagem. Parecer de mérito
é de terceiro.

---

## 1. O limiar foi escolhido por medição, antes de escrever a regra

Rodei as duas variantes contra os casos reais do repositório **antes** de decidir:

| caso | limiar 1 dígito | limiar 2 dígitos |
|---|---|---|
| `c074-caso.json` (legítimo) | ok | ok |
| `c081-caso.json` (legítimo) | **acusa `4`, `5`, `5`, `95`** | acusa `95` |

Com limiar 1, o rótulo da própria asserção entra como número: os `4` e `5` vieram de `P4:` e
`P5:`. **Ruído puro.** Com 2, some.

**Limiar escolhido: 2 dígitos**, contando após remover separador de milhar.

**O que isso deixa passar, declarado:** adulteração de um número de **um** dígito só — trocar
`4a²` por `5a²`. O sinal de um dígito é fraco demais para o ruído que traz, e o teste cobre esse
caso como comportamento esperado, não como esquecimento.

---

## 2. O `95` do `C-081` era achado de verdade, não falso positivo

O check acusou `95` no método `medir_a_amostra_da_tabela` — e ele tinha razão. Esse método cita
`MED-C081` L61 e L84–85, que falam da tabela de 5 primos e **não contêm `95`**. O `95` vem de
L23–L25, que estava citado **no outro método**.

Acrescentei a citação que cobre o `95` àquele método e o caso passa, mantendo o mesmo veredito
(`no_verified_path`).

**Foi o comportamento que eu queria:** o check não bloqueou, empurrou para citar direito. E
achou uma lacuna num caso que **eu** tinha montado à mão e declarado conferido em `T-134`.

---

## 3. Os quatro comportamentos, rodados

| caso | resultado | código |
|---|---|--:|
| `C-074` legítimo | `plan_found` · `numeros 7 conferido(s) (>= 2 digitos)` | **0** |
| fórmula inventada (`999p`, `13a²`, `/1000`) — o caso de `RC-T-126` | recusa: `13` e `1000` ausentes | **2** |
| **um dígito trocado** (`/1537` em vez de `/1536`) | recusa: `1537` ausente | **2** |
| escape declarado no método | `plan_found` · `1 metodo(s) com escape declarado` | **0** |

O caso do **um dígito** é o que separa esta camada de uma busca superficial — e é exatamente o
que o `qwen3:0.6b` respondeu `SIM` três vezes em três.

---

## 4. O escape, e por que ele quase não funcionou

Um método pode declarar `"numeros_nao_conferiveis": "<motivo>"` no próprio caso. Os números dele
não são exigidos, e **o motivo entra no `resumo.json`** — `grep` acha quem pulou e por quê.

**Um defeito que peguei em ato:** na primeira versão eu lia o escape de `m.get(...)` sobre os
métodos já montados — e `metodo()` monta um dict de chaves fixas e **descarta o resto**. O escape
nunca funcionaria: quem declarasse acharia que declarou e continuaria recusado. Passei a lê-lo do
JSON de entrada. Está comentado no código, porque escape que não funciona é pior que escape
nenhum.

---

## 5. Por que sem modelo — medido, não suposto

Sonda com o Ollama local, antes de escrever a regra:

| via | resultado |
|---|---|
| `qwen3-embedding:0.6b` — assunto certo × assunto alheio | 0,6956 × 0,3404 — **separa bem** |
| `qwen3-embedding:0.6b` — fórmula verdadeira × inventada, **mesma citação** | 0,6956 × 0,6530 — **não separa** (0,04 é ruído) |
| `qwen3:0.6b` como juiz, temperatura 0, 3 rodadas | `SIM` para as três variantes, inclusive `/1537` — **zero discriminação** |
| presença de número, determinística | **pega as duas falsas, inclusive a de um dígito** |

Usar o `0.6b` como verificador fabricaria exatamente o lastro falso que `RC-T-126` derrubou —
com o agravante de o `resumo.json` passar a dizer "conferido". A via determinística é mais
barata, não tem variância entre rodadas e não expõe corpus.

---

## 6. Veredito, ramo por ramo

| ramo | veredito |
|---|---|
| **(a) FALSO POSITIVO EM CASO LEGÍTIMO** | **NÃO DISPAROU.** `c074-caso` passa; o acusado em `c081-caso` era lacuna real de citação, e citar direito resolve |
| **(b) NÃO PEGA O QUE DEVE** | **NÃO DISPAROU.** Recusa a fórmula inventada **e** a variante de um dígito |
| **(c) ESCAPE MUDO** | **NÃO DISPAROU.** O escape exige motivo, aparece no stdout e viaja no `resumo.json` |

**Portão de rito:** `npm test` **242 passando, 0 falhando** (244 testes); `validar.js` passa com
4603 documentos; `git status` sobre `research/ferramentas/harness/versoes/` devolve **0
arquivos** — o motor congelado não foi tocado.

---

## 7. O que a camada **NÃO** garante

**Não garante que a afirmação esteja certa.** Número certo em contexto errado passa. Negação
passa igual: o efeito que diz *"não de 95"* exige que `95` esteja citado, **não** que a citação
concorde com a negação.

O veredito do motor continua **invariante à verdade do que se declara**. As duas camadas juntas
movem o `plan_found` de *"cadeia bem formada"* para *"cadeia bem formada, ancorada em arquivo que
existe, e cujos números constam da fonte"*. Isso é mais do que ontem. **Não é prova de claim**, e
ler assim seria repetir o defeito que `RC-T-126` mediu.

O degrau que falta — decidir se a linha **sustenta** o efeito — continua exigindo leitor, e
continua sem dono. Está registrado desde `T-135`.
