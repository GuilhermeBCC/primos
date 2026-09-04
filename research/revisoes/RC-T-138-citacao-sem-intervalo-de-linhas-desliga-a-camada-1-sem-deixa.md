---
id: RC-T-138
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-138
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-08-31
atualizado_em: 2026-09-04T14:33:08-03:00
---

# RC-T-138 — citacao sem intervalo de linhas desliga a camada 1 sem deixar registro: a formula inventada de RC-T-126 passa com plan_found e resumo.json dizendo 3 conferidos e escapes vazio

## Contrato e execução

**O que a entrega promete.** `RES-T-138` abre com *"Estado de execução: `passou`. Os três ramos
do critério de morte foram medidos e nenhum disparou"*, e a §6 repete ramo a ramo. A camada 1 é
descrita como a que *"pega exatamente o erro que derrubou o dossiê de `C-074`"* — fórmula
adulterada dentro de uma citação que fala do assunto certo.

**O que o artefato mede.** A regra implementada em `conferir_numeros`
(`research/ferramentas/harness/motor.py:371`) é: para cada número de ≥ 2 dígitos no efeito,
`token in corpus or puro in corpus`, onde `corpus` é a concatenação dos trechos citados daquele
método e `puro` é o token sem `.` e sem `,`.

**A lacuna, e ela é de escopo, não de sinal.** O `corpus` contra o qual a busca roda é montado em
`motor.py:487`: quando a citação **não traz intervalo de linhas**, o arquivo **inteiro** entra. E
a busca é por **substring**, não por número. As duas escolhas não estão declaradas na §7 (*"O que
a camada NÃO garante"*), que só declara *"número certo em contexto errado passa"*. O limite real é
maior do que o declarado, e os ramos (b) e (c) têm rota aberta que a entrega não exercitou.

Todos os casos de prova abaixo rodaram contra `research/ferramentas/harness/motor.py` no commit
`b3bc2736`, o mesmo que a entrega descreve.

## Achados

### 1 — `bloqueante` — citar o arquivo inteiro desliga a camada 1, e nada registra que foi pulado

A gramática de citação aceita `citation:<caminho>` sem `#Lini-Lfim`. A camada 0 conta essa citação
como conferida (`conferidas += 1`), e a camada 1 recebe **o arquivo inteiro** como corpus
(`motor.py:487`).

Medido, com **a fórmula inventada de `RC-T-126`** — a mesma que a tarefa existe para pegar. Efeito
declarado: `P1: a forma fechada e [p^2 - 999p + 7 + 13a^2]/1000.`

| método cita | código | stdout | `resumo.json` |
|---|--:|---|---|
| `research/migracao/equivalencias.md` (566 B, inteiro) | **2** | recusa | — |
| `research/migracao/propriedade.md` (193 523 B, inteiro) | **0** | `numeros 3 conferido(s) (>= 2 digitos)` | `{"conferidos": 3, "escapes": [], ...}` · `veredito: plan_found` |

Os três números que a §3 da entrega declara terem sido recusados (`999`, `13`, `1000`) são
"encontrados" no arquivo grande, e o motor devolve `plan_found`.

Quão vazia fica a conferência, medido por força bruta sobre três fontes reais do repositório —
fração dos números de N dígitos que ocorrem como substring no arquivo inteiro:

| arquivo | bytes | 2 díg. | 3 díg. | 4 díg. |
|---|--:|--:|--:|--:|
| `research/migracao/propriedade.md` | 193 523 | **100,0 %** | **100,0 %** | 39,4 % |
| `fontes-legadas/brain/REGISTRY.md` | 34 038 | **100,0 %** | 19,0 % | 1,1 % |
| `research/ferramentas/harness/motor.py` | 27 835 | 30,0 % | 1,8 % | 0,1 % |

`propriedade.md` está **dentro do bundle desta própria tarefa**. Contra ela, a camada 1 aceita
todo número de 2 e de 3 dígitos que se queira escrever.

Isto atinge **dois** ramos do critério de morte, e a §6 declara os dois fechados:

- **ramo (b)** — *"se a camada não recusar a fórmula inventada de `RC-T-126` … falha"*. Ela não
  recusa, quando a citação é de arquivo inteiro;
- **ramo (c)** — *"se houver como pular a conferência sem deixar registro no próprio caso, falha.
  Exceção declarada é aceitável; exceção silenciosa é o defeito"*. Omitir `#L…` é exatamente pular
  sem registrar: o `resumo.json` afirma `"conferidos": 3` e `"escapes": []`. O escape legítimo
  exige motivo e aparece; este não exige nada e não aparece em lugar nenhum.

É o lastro falso que a própria entrega diz estar evitando na §5 — com o agravante que ela mesma
nomeia: *"o `resumo.json` passar a dizer 'conferido'"*.

**Menor conserto:** contar as citações sem intervalo por método e devolvê-las na saída ao lado de
`escapes` — p. ex. `"sem_intervalo": [{"metodo": ..., "caminho": ...}]`. Não precisa recusar;
precisa **registrar**, que é o que o ramo (c) pede. Uma linha no `return` e uma no `print`.

### 2 — `maior` — a busca é por substring, então adulteração que encurta o número passa

`token in corpus` casa em qualquer posição. Contra uma fonte que diz `o valor medido e 1536 sobre
39 primos`, citada com intervalo de linha exato (`#L2-L2`):

| efeito declarado | esperado | obtido |
|---|--:|--:|
| `1536` (controle legítimo) | 0 | 0 ✓ |
| `1537` (o caso da entrega) | 2 | 2 ✓ |
| **`153`** | 2 | **0** |
| **`15`** | 2 | **0** |
| **`53`** | 2 | **0** |

A §3 da entrega apresenta o caso `1537` como *"o que separa esta camada de uma busca
superficial"*. Ele separa de uma busca por **substituição** de dígito; não separa de **truncar** o
número, que é adulteração de um dígito igualmente e passa com `numeros 2 conferido(s)`. A
conclusão sobrevive — a camada continua pegando o caso `RC-T-126` com citação de linha —, mas com
escopo menor que o declarado.

**Menor conserto:** casar com fronteira de dígito, `re.search(rf"(?<!\d){re.escape(puro)}(?!\d)",
corpus)`, sobre o corpus também normalizado. Não é experimento novo: é a mesma regra, aplicada a
número em vez de a texto.

### 3 — `maior` — a normalização de separador de milhar só funciona num sentido

`_digitos` normaliza o **token do efeito** e nunca o **corpus**. Medido, com intervalo de linha
exato nos dois casos:

| efeito | fonte diz | obtido |
|---|---|--:|
| `1.536` | `1536` | 0 ✓ |
| **`1536`** | **`1.536`** | **2 — recusa** |

O item 3 da tarefa pede normalizar `1.536` contra `1536`; metade do caso não está coberta, e a
metade que falta **recusa fonte legítima**. É o mecanismo do ramo (a) — falso positivo em caso
legítimo. O ramo não disparou contra `c074-caso.json` e `c081-caso.json` porque nenhum dos dois
escreve milhar com ponto, não porque a rota esteja fechada.

**Menor conserto:** aplicar `_digitos` também ao corpus, e buscar o token normalizado no corpus
normalizado.

### 4 — `menor` — `_digitos` inventa equivalência entre decimal e milhar, e não declara

`_digitos` remove `.` e `,` sem distinguir milhar de decimal, e `NUMERO` casa `\d+(?:[.,]\d+)?`
como um token só. Logo `1.5 ≡ 15` e `153.6 ≡ 1536`. Medido contra a fonte que diz `1536`:

| efeito | obtido |
|---|--:|
| `1.5` | **0 — passa** |
| `153.6` | **0 — passa** |

O item 3 da tarefa dizia, textualmente: *"Não invente equivalência de notação além disso — `10^7`
contra `10000000` é exatamente o tipo de coisa que vira falso positivo."* Uma equivalência foi
inventada, na direção oposta (falso negativo), e não está na §7.

**Menor conserto:** uma linha na §7 e no docstring declarando que decimal e milhar são
indistinguíveis para a regra — ou tratar o separador decimal à parte.

### 5 — `maior` — o ramo (a) foi medido contra dois arquivos que não existem no repositório

O ramo (a) manda medir contra `c074-caso.json` e `c081-caso.json`, *"ANTES de fechar"*. Nenhum dos
dois está no repositório:

```
find . -name "c074*" -o -name "c081*" | grep -v node_modules   # 0 resultados
```

O teste novo em `research/testes/operacao.test.js` usa uma fixture sintética escrita dentro do
próprio teste, não esses casos. A medição da §1 (a tabela do limiar 1 × 2 dígitos, e os `4`/`5`
vindos de `P4:`/`P5:`) e a da §2 (o `95` do `C-081`) são, hoje, **transcrições**: nenhum terceiro
pode repeti-las. O executor viu isto e propôs o registro — aceito, virou `OP-539`. Registro aqui
porque é o ramo (a) do critério de morte que fica sem lastro verificável, não só um resíduo.

**Menor conserto:** versionar os dois `caso.json`, ou converter a medição do limiar em teste.

### 6 — `menor` — `prova-contexto.md` declara zero exclusões e o bundle omite as cinco entradas nomeadas

A tarefa nomeia por caminho: `motor.py`, `T-135/outbox/resultado.md`, `RC-T-126-*.md`,
`T-134/outbox/resultado.md`, `research/schemas/execucao.schema.md`. Nenhuma está nas *Fontes
incorporadas* da `prova-contexto.md`, e as tabelas *Exclusões* e *Referências não resolvidas* estão
**vazias**. É a pergunta 10 do papel, e a resposta é que a lista de exclusões não descreve o bundle.

Não é bloqueante aqui porque o executor trabalhou na árvore viva e demonstravelmente leu `motor.py`
(editou-o). Mas o padrão já está registrado em `OP-527` (T-126), `OP-534` e `OP-538` (T-135) —
**T-138 é a quarta ocorrência**. Não abro uma quinta duplicata.

## Explicação rival

**A mais barata que produz o mesmo resultado: quem faz o trabalho não é a conferência de número, é
a estreiteza da janela citada.**

A entrega atribui o efeito à regra (*"presença de número, determinística, pega os dois casos
falsos"*). A rival diz: o que rejeita a fórmula inventada é o intervalo `#L2-L2` ter uma linha só,
onde quase nenhum número cabe. A regra é o mesmo código nos dois casos.

Ela **não foi excluída**, e o achado 1 é o teste que a decide: mesma regra, mesma fórmula
inventada, mesmo motor — janela estreita recusa (código 2), arquivo inteiro aceita (código 0,
`plan_found`). A variável que muda o veredito é o tamanho da janela, não a conferência de número.

Isso não anula a camada: com janela estreita ela mede algo real e barato. Anula a **generalização**
de que ela *"pega o erro que derrubou o dossiê de `C-074`"* sem qualificar em que citação.

## O que não caiu

Bastante, e é preciso dizer:

- **a recusa de usar modelo está certa e está medida.** A sonda (embedding 0,6956 × 0,6530 na
  mesma citação; `qwen3:0.6b` respondendo `SIM` às três variantes em 3 de 3 com temperatura 0) é a
  evidência adequada para a conclusão, e o argumento de que usá-lo *"fabricaria o lastro falso que
  `RC-T-126` acabou de derrubar"* está correto. Tentei derrubar por aqui e não consegui;
- **o limiar foi decidido por medição antes da regra, e o ruído relatado é real.** Rótulo de
  asserção (`P4:`, `P5:`) entrando como número é falso positivo genuíno, e cortar em 2 dígitos é a
  resposta proporcional. O que o corte deixa passar está declarado sem eufemismo;
- **o escape declarado funciona como prometido.** Exige motivo não vazio (`if motivo:`, e `main`
  filtra por truthiness), e o motivo viaja no `resumo.json`. Este é o único caminho de exceção que
  a entrega desenhou, e ele está certo; o problema do achado 1 é um caminho que ela **não**
  desenhou;
- **o defeito do `metodo()` foi pego em ato e contado contra si.** Ler o escape de um dict de
  chaves fixas nunca funcionaria, e a entrega diz isso em vez de esconder. Vale o mesmo para a §2:
  o `95` era lacuna real num caso que o próprio autor tinha certificado em `T-134`. Entrega que
  reporta achado contra si é mais confiável, não menos;
- **os quatro comportamentos da §3 rodam.** Reproduzi o controle legítimo (`1536` → código 0,
  `numeros 2 conferido(s)`) e a recusa de `1537` (código 2). A tabela não está inflada;
- **`versoes/` não foi tocada**, e `conferir_citacoes` tem um único chamador, então `_trechos` não
  vaza para o `resumo.json` nem para outra camada (`grep -rn "conferir_citacoes\|_trechos"
  --include=*.py --include=*.js`).

A §7 da entrega também está substancialmente certa sobre o que declara — inclusive o caso da
negação (*"não de 95"*). Ela é incompleta, não falsa.

## Oportunidades

- **`OP-539`** (criada nesta revisão, da proposta 1 do executor, aceita) — `c074-caso.json` e
  `c081-caso.json` não existem no repositório; o ramo (a) não é repetível por terceiro;
- **`OP-540`** (criada nesta revisão, da proposta 3 do executor, aceita) — `metodo()` descarta
  campos extras do `caso.json` em silêncio;
- **`T-140`** (criada nesta revisão, da proposta 2 do executor, aceita) — camada 2, triagem de
  assunto por embedding, só na direção de recusar. É a via medida que ainda não foi usada, tem
  critério de morte nos dois sentidos, e nasce da sonda desta entrega;
- **`OP-538`** — quarta ocorrência do mesmo defeito de `prova-contexto.md` (achado 6).
  Deliberadamente não dupliquei;
- **em aberto, sem dono e não bloqueante:** a gramática de citação permite `citation:<caminho>` sem
  intervalo, e nenhuma das duas camadas registra que a âncora é o arquivo inteiro. O achado 1 pede
  o registro; decidir se a gramática deve continuar aceitando âncora larga é decisão de escopo, e
  não é minha — crítico não propõe a tese substituta.
